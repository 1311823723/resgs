@echo off
setlocal
cd /d "%~dp0"
if not exist logs mkdir logs
node runtime\webtest\packs-check.cjs
if errorlevel 1 goto failed
node runtime\webtest\draft-check.cjs
if errorlevel 1 goto failed
node runtime\webtest\diy-check.cjs
if errorlevel 1 goto failed
node runtime\webtest\kele-skills-check.cjs
if errorlevel 1 goto failed
node runtime\webtest\slot-hp-check.cjs
if errorlevel 1 goto failed
node runtime\webtest\kele-check.cjs 2026
if errorlevel 1 goto failed
node runtime\webtest\rules-check.cjs 2
if errorlevel 1 goto failed
echo V1 gameplay checks passed.
exit /b 0
:failed
echo V1 gameplay check failed. Review the output above.
exit /b 1
