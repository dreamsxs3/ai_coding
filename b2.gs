'reinit'
*打开7月降水数据
'open d:\sx04\pre7.ctl'
*设置经度范围
'set lon 0 360'
*设置纬度范围
'set lat -90 90'
*设置层次
'set z 1'
*设置时次
'set t 1 60'
*计算60年平均值
'define preclim=ave(pre,t=1,t=60)'
*-----绘图----------
'set grid off'
'set grads off'
*设置绘图的经度范围
'set lon 70 140'
*设置绘图的纬度范围
'set lat 15 55'
*设置时次
'set t 1'
*显示60年平均值
'd preclim'
*用q w2xy命令将经纬度坐标转化为画布坐标
'q w2xy 117.5 32.5'
*提取画布坐标赋值给x1和y1
x1=subwrd(result,3)
y1=subwrd(result,6)
*设置字符串颜色、位置等属性
'set string 2 c 8 0'
*设置字符串大小
'set strsiz 0.2'
*绘制字符串W
'draw string 'x1' 'y1' W'
*存图
'printim d:\sx04\preclim.png white'
'reinit'
;
