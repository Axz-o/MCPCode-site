# Deployment Checklist

1. Verify `NEXT_PUBLIC_BASE_PATH` and `NEXT_PUBLIC_SITE_URL` environment variables.
2. Run `npm run lint` and `npm run build` locally.
3. Confirm static output in `out/` builds without errors.
4. Check GitHub Actions workflow status after pushing to `main`.
