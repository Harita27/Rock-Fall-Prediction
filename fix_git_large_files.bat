@echo off
echo Removing large files from Git tracking...

REM Remove large files from Git cache
git rm -r --cached backend/venv/
git rm -r --cached frontend/node_modules/

REM Add updated .gitignore
git add .gitignore

REM Create new commit
git commit -m "Remove large files and update .gitignore"

REM Force push to GitHub (this will overwrite the remote)
git push -f origin main

echo Done! Repository cleaned and pushed to GitHub.
pause
