set WORKSPACE=..\Tools\Luban

set LUBAN_DLL=%WORKSPACE%\Tools\Luban\Luban.dll
set CONF_ROOT=.\

dotnet %LUBAN_DLL% ^
    -t all ^
    -c typescript-json ^
    -d json  ^
    --conf %CONF_ROOT%\luban.conf ^
    -x outputCodeDir=..\server\src\core\schema ^
    -x outputDataDir=..\server\src\datas 

pause