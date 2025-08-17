@echo off
echo Starting emoji fix process...

REM Fix the corrupted Unicode characters one by one
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸ\"„', '🔄' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸ\"°', '💰' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"  
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸ¥', '🏥' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸŒ¾', '🌾' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸŒ±', '🌱' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸžï¸', '🏞️' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸ\"§', '🔧' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸ\"•', '💕' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸ\"¥', '👥' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸ¥›', '🥛' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸš›', '🚛' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸ¦', '🏦' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸ\"š', '📚' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸ\"', '📁' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸ\"‹', '📋' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"
powershell -Command "(Get-Content 'src\pages\Financial.tsx' -Raw -Encoding UTF8) -replace 'ðŸ', '🐐' | Set-Content 'src\pages\Financial.tsx' -Encoding UTF8"

echo Emoji fix completed!
pause
