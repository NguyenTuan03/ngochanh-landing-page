# Gửi form liên hệ qua Amazon SES (Amplify Hosting)

## Luồng hoạt động

```
Khách bấm "Gửi yêu cầu"
  → ContactForm (useActionState)
  → server action submitContact (src/app/actions/contact.ts)
      1. parseContactForm   → sai: trả lỗi từng ô
      2. isLikelyBot        → bot: giả "thành công", không gửi
      3. deliverContactRequest
           → sendContactEmail (src/lib/mailer.ts)
               - thiếu SES_REGION / SES_FROM_EMAIL → Skipped (chỉ ghi log)
               - có cấu hình → SESv2 SendEmail (quyền lấy từ IAM compute role của Amplify)
           → lỗi SES: ghi log CloudWatch, báo khách "Chưa gửi được… gọi 0905 269 595"
  → Email tới CONTACT_TO_EMAIL (mặc định dntnngockhanh@yahoo.com.vn)
```

Không có access key nào trong code hoặc biến môi trường. Amplify cấp quyền tạm thời qua IAM compute role.

---

## Bước 1. Xác minh tên miền trong SES

1. AWS Console → **Amazon SES**. Chọn region **Asia Pacific (Singapore) `ap-southeast-1`** (góc trên phải).
2. **Configuration → Identities → Create identity → Domain**.
   - Domain: `your-domain.vn` (tên miền của bạn).
   - Bật **Easy DKIM**, chọn **RSA_2048_BIT**.
   - Create identity.
3. SES hiện **3 bản ghi CNAME**. Thêm cả 3 vào nơi quản lý DNS của tên miền (Mắt Bão, PA, iNET, Cloudflare…).
   - Nếu tên miền ở Route 53, bấm **Publish DNS records to Route 53**.
4. Thêm bản ghi DMARC để Yahoo tin thư hơn:
   - Loại `TXT`, tên `_dmarc`, giá trị `v=DMARC1; p=none;`
5. Chờ trạng thái **Verified** (thường vài phút, tối đa 72 giờ).

## Bước 2. Xác minh email nhận (vì đang ở sandbox)

Tài khoản SES mới ở chế độ **sandbox**: chỉ gửi được tới địa chỉ đã xác minh, tối đa 200 thư/ngày. Form chỉ gửi về email công ty nên **không cần xin ra khỏi sandbox**.

1. **Create identity → Email address** → `dntnngockhanh@yahoo.com.vn`.
2. Mở hộp thư Yahoo, bấm link xác minh (kiểm tra cả mục Spam).

## Bước 3. Tạo IAM role cho Amplify

1. **IAM → Roles → Create role → Custom trust policy**, dán:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    { "Effect": "Allow", "Principal": { "Service": "amplify.amazonaws.com" }, "Action": "sts:AssumeRole" }
  ]
}
```

2. Next → bỏ qua bước chọn policy có sẵn → đặt tên `ngochanh-amplify-ses` → Create role.
3. Mở role vừa tạo → **Add permissions → Create inline policy → JSON**. Thay `<ACCOUNT_ID>` (12 số, góc trên phải console) và tên miền:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "ses:SendEmail",
      "Resource": "arn:aws:ses:ap-southeast-1:<ACCOUNT_ID>:identity/*",
      "Condition": { "StringEquals": { "ses:FromAddress": "lienhe@your-domain.vn" } }
    }
  ]
}
```

4. Đặt tên `ses-send-contact` → Create policy.

## Bước 4. Gắn role vào Amplify

1. **Amplify → app ngochanh → App settings → IAM roles**.
2. Mục **Compute role → Edit**. Chọn branch `main`, chọn role `ngochanh-amplify-ses` → **Save**.

## Bước 5. Biến môi trường

**Amplify → App settings → Environment variables → Manage variables**:

| Biến | Giá trị |
|---|---|
| `SES_REGION` | `ap-southeast-1` |
| `SES_FROM_EMAIL` | `lienhe@your-domain.vn` (bất kỳ địa chỉ nào thuộc tên miền đã xác minh, không cần tạo hộp thư) |
| `CONTACT_TO_EMAIL` | `dntnngockhanh@yahoo.com.vn` |

`amplify.yml` đã ghi các biến này vào `.env.production` lúc build, vì Amplify không tự chuyển biến môi trường cho phần server.

Sau đó **Redeploy this version** (hoặc push code mới).

## Bước 6. Kiểm tra

1. Mở web, gửi thử form.
2. Kiểm tra Yahoo. Nếu thư nằm ở Spam, bấm **Không phải thư rác**.
3. Nếu web báo "Chưa gửi được yêu cầu…": vào **Amplify → Hosting → Monitoring → Hosting compute logs** và tìm dòng `[contact-request] gửi SES thất bại`.

| Lỗi trong log | Nguyên nhân |
|---|---|
| `Email address is not verified` | Bước 1 hoặc bước 2 chưa Verified |
| `AccessDenied` / `not authorized to perform: ses:SendEmail` | Bước 3/4: role chưa gắn hoặc sai `ses:FromAddress` |
| `Could not load credentials` | Chưa gắn compute role cho đúng branch |

## Chi phí

SES: khoảng 0,10 USD / 1.000 thư. Với form liên hệ, chi phí gần như bằng 0.
