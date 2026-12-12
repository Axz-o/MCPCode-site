# Admin Panel Troubleshooting

- Ensure **Site URL** and **Redirect URLs** in Supabase Authentication match the deployed `/admin/` path.
- Confirm public sign-ups are disabled in Supabase Authentication settings.
- Verify that TOTP MFA is enabled and `public.admin_config` contains the owner UUID.
