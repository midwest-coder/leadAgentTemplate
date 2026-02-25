# scripts/init_dev_tools.ps1
Write-Host "Configuring Dev Tooling (Prettier, ESLint, Husky)..." -ForegroundColor Cyan

# Prettier
$prettierConfig = '{
  "semi": true,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}'
Set-Content -Path ".prettierrc" -Value $prettierConfig

# EditorConfig
$editorConfig = 'root = true

[*]
charset = utf-8
indent_style = space
indent_size = 2
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true'
Set-Content -Path ".editorconfig" -Value $editorConfig

Write-Host "Tooling configurations injected." -ForegroundColor Green
Write-Host "Lefthook/Husky setup should be executed by Engineer upon git init." -ForegroundColor Yellow
