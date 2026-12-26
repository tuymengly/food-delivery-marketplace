<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="color-scheme" content="light">
<title>Your 24Hour Food verification code</title>
<!--[if mso]>
<noscript>
<xml>
<o:OfficeDocumentSettings>
<o:PixelsPerInch>96</o:PixelsPerInch>
</o:OfficeDocumentSettings>
</xml>
</noscript>
<![endif]-->
<style>
    @font-face {
        font-family: 'Noto Sans Khmer';
        src: url("{{ rtrim(config('marketplace.customer_app_url'), '/') }}/fonts/NotoSansKhmer-Regular.ttf") format("truetype");
        font-weight: 400;
        font-style: normal;
        font-display: swap;
        unicode-range: U+1780-17FF, U+19E0-19FF;
    }
    @font-face {
        font-family: 'Noto Sans Khmer';
        src: url("{{ rtrim(config('marketplace.customer_app_url'), '/') }}/fonts/NotoSansKhmer-Bold.ttf") format("truetype");
        font-weight: 700;
        font-style: normal;
        font-display: swap;
        unicode-range: U+1780-17FF, U+19E0-19FF;
    }
    body, table, td { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; }
    body { margin: 0; padding: 0; width: 100% !important; background-color: #F4F5F7; }
    table { border-collapse: collapse; }
    img { border: 0; display: block; }
    a { text-decoration: none; }

    @media only screen and (max-width: 600px) {
        .email-container { width: 100% !important; }
        .email-padding { padding-left: 24px !important; padding-right: 24px !important; }
        .otp-headline { font-size: 26px !important; line-height: 32px !important; }
    }
</style>
</head>
<body style="margin:0; padding:0; background-color:#F4F5F7;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F4F5F7;">
        <tr>
            <td align="center" style="padding: 32px 16px;">
                <table role="presentation" class="email-container" width="600" cellpadding="0" cellspacing="0" style="width:600px; max-width:600px; background-color:#ffffff; border:1px solid #E2E5EC;">

                    <!-- Header: Deep Blue with Gold Bottom Accent -->
                    <tr>
                        <td class="email-padding" align="left" style="background-color:#1434CB; padding: 22px 40px; border-bottom: 4px solid #F7B600;">
                            <span style="font-size:22px; font-weight:700; color:#ffffff; letter-spacing:0.5px; font-style:italic;">
                                24Hour Food
                            </span>
                        </td>
                    </tr>

                    <!-- Body -->
                    <tr>
                        <td class="email-padding" style="padding: 38px 40px 28px 40px;">
                            <!-- Prominent Code Headline -->
                            <h1 class="otp-headline" style="margin:0 0 18px 0; font-size:32px; line-height:38px; font-weight:400; color:#1E293B; text-align:left;">
                                <strong style="font-weight:700; color:#0B1F3B; user-select:all; -webkit-user-select:all;">{{ $code }}</strong> is your one-time code
                            </h1>

                            <p style="margin:0 0 22px 0; font-size:15px; line-height:24px; color:#53657D; text-align:left;">
                                Let’s make sure it’s you. Use this one-time code to continue with your account on 24Hour Food. Expires in <strong style="color:#1E293B;">{{ $ttlMinutes }} minutes</strong>.
                            </p>

                            <p lang="km" style="margin:-12px 0 22px 0; font-size:15px; line-height:27px; color:#53657D; text-align:left; font-family:'Helvetica Neue',Helvetica,Arial,'Noto Sans Khmer',sans-serif;">
                                សូមបញ្ចូលលេខកូដនេះក្នុង 24Hour Food ដើម្បីបន្ត។
                            </p>

                            <!-- Selectable code box -->
                            <table role="presentation" cellpadding="0" cellspacing="0" style="margin: 0 0 10px 0;">
                                <tr>
                                    <td align="center" style="background-color:#F0F5FF; border:1px solid #C8D8F2; border-radius:6px; padding:12px 24px; font-family:'Courier New', Courier, monospace; font-size:24px; font-weight:700; letter-spacing:6px; color:#0B1F3B; user-select:all; -webkit-user-select:all;">
                                        {{ $code }}
                                    </td>
                                </tr>
                            </table>
                            <p style="margin:0 0 28px 0; font-size:12px; line-height:18px; color:#64748B; text-align:left;">
                                Tap or click the code above to select it, then copy.
                            </p>

                            <p lang="km" style="margin:-20px 0 28px 0; font-size:12px; line-height:23px; color:#64748B; text-align:left; font-family:'Helvetica Neue',Helvetica,Arial,'Noto Sans Khmer',sans-serif;">
                                សូមជ្រើសរើសលេខកូដខាងលើ រួចចម្លងទៅក្នុងកម្មវិធី។
                            </p>

                            <!-- Subtle Divider -->
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td style="border-top:1px solid #E5E7EB; font-size:0; line-height:0;">&nbsp;</td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Security Note -->
                    <tr>
                        <td class="email-padding" style="padding: 0 40px 36px 40px;">
                            <p style="margin:0 0 6px 0; font-size:14px; line-height:20px; font-weight:700; color:#1E293B;">
                                Didn’t request this code?
                            </p>
                            <p style="margin:0; font-size:14px; line-height:22px; color:#53657D;">
                                If you didn’t ask for this code, you can safely ignore this email. Never share a verification code with anyone.
                            </p>
                        </td>
                    </tr>

                    <!-- Footer -->
                    <tr>
                        <td class="email-padding" align="left" style="padding: 20px 40px; background-color:#F8FAFC; border-top:1px solid #E5E7EB;">
                            <p style="margin:0; font-size:12px; line-height:18px; color:#94A3B8;">
                                This is an automated service email from 24Hour Food. Please do not reply to this message.
                            </p>
                        </td>
                    </tr>

                </table>
            </td>
        </tr>
    </table>
</body>
</html>
