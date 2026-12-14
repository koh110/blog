# blog

image convert

```bash
for f in ./*.png; do convert -quality 100 -resize 320x -define jpeg:extent=500kb "$f" "${f%.png}.jpeg"; done
```

## Cloudflare Workers へのデプロイ

リポジトリのルートで実行します。Astro の生成物は `astro/dist` に出力され、`cf` CLI が既存の `blog-worker` へ静的アセットをデプロイします。

```bash
npm ci
npm run build
npm run deploy:dry-run
```

本番デプロイには `CLOUDFLARE_API_TOKEN` と `CLOUDFLARE_ACCOUNT_ID` が必要です。`main` への push は GitHub Actions のデプロイworkflowで本番Workerへ反映されます。ローカルから実行する場合は、対象リリースの識別子を指定します。

```bash
npm run deploy -- --message "$(git rev-parse HEAD)"
```
