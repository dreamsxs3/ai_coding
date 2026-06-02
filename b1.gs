'reinit'
*打开nc数据
'sdfopen d:\sx04\pr_wtr.eatm.mon.mean.nc'
*设置写数据
'set gxout fwrite'
'set undef -9.99e+08'
*设置写入数据文件的路径和文件名
'set fwrite d:\sx04\pre7.grd'
*设置经度范围（格点形式更好）
'set x 1 144'
*设置纬度范围（格点形式更好）
'set y 1 73'
*设置垂直层次
'set z 1'
*写循环结构进行时次设置
*以年份作为循环变量最方便，也可以用时次
yr=1951
*循环语句开始语句，设定循环进行的条件
while(yr<=2010)
*若以年份作为循环时设置时间为某年7月；
*若以时次作为循环，设置时间为某年7月所在时次
'set time jul'yr
*显示变量
'd pr_wtr'
*设定循环变量累加，如以年份作为循环，累加加1
*如以时次作为循环，累加12
yr=yr+1
*循环结束语句
endwhile
*结束写数据
'disable fwrite'
'reinit'
;
