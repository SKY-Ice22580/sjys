// 立即执行函数，防止变量污染 (function() {})();

// 情感预警模块
(function () {
  // 1.实例化对象
  var myChart = echarts.init(document.querySelector(".bar2 .chart"));
   // 2.指定配置项和数据
  // 目标最终数据
const finalData = [
  { value: 4137, name: '积极', itemStyle: { color: '#1089E7' } },
  { value: 653, name: '消极', itemStyle: { color: '#F57474' } },
  { value: 230, name: '中性', itemStyle: { color: '#56D0E3' } }
];

// 初始数据从0开始，做动画效果
const data = [
  { value: 0, name: '积极', itemStyle: { color: '#1089E7' } },
  { value: 0, name: '消极', itemStyle: { color: '#F57474' } },
  { value: 0, name: '中性', itemStyle: { color: '#56D0E3' } }
];

const option = {
   xAxis: { 
    max: 'dataMax',
    axisLabel: {
      color: "#fff" // x轴刻度标签白色
    }
  },
  yAxis: {
    type: 'category',
    inverse: true,
    data: ['积极', '消极', '中性'],
    animationDuration: 300,
    animationDurationUpdate: 300,
    axisLabel: {
      color: "#fff" // y轴刻度标签白色
    }
  },
  series: [
    {
      type: 'bar',
      realtimeSort: true,
      label: { show: true, position: 'right', valueAnimation: true },
      data: data
    }
  ],
  legend: { show: true },
  animationDuration: 0,
  animationDurationUpdate: 3000,
  animationEasing: 'linear',
  animationEasingUpdate: 'linear'
};

myChart.setOption(option);

// 动态增长函数，最终增长到目标值
function run() {
  let completed = true;
  data.forEach((item, index) => {
    if (item.value < finalData[index].value) {
      // 每次增加随机步长，避免超过最终值
      const step = Math.ceil(Math.random() * (finalData[index].value * 0.05)); 
      item.value = Math.min(item.value + step, finalData[index].value);
      completed = false;
    }
  });

  myChart.setOption({ series: [{ data }] });

  if (!completed) {
    // 每 50ms 更新一次动画，直到到达最终值
    setTimeout(run, 50);
  }
}
  run();

  // 4.让图表随屏幕自适应
  window.addEventListener('resize', function () {
    myChart.resize();
  })
})();

// 关注热点预警模块
(function () {
  
  var myChart = echarts.init(document.querySelector(".line .chart"));

  // 声明颜色数组
  var myColor = ["#1089E7", "#F57474", "#56D0E3", "#F8B448", "#8B78F6"];
  // 2.指定配置项和数据
  var option = {
    grid: {
      top: "10%",
      left: '22%',
      bottom: '10%',
      // containLabel: true
    },
    xAxis: {
      // 不显示x轴相关信息
      show: false
    },
    yAxis: [{
      type: 'category',
      // y轴数据反转，与数组的顺序一致
      inverse: true,
      // 不显示y轴线和刻度
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      // 将刻度标签文字设置为白色
      axisLabel: {
        color: "#fff"
      },
      data: ["雪山", "索道", "海拔", "氧气", "冰川"]
    }, {
      // y轴数据反转，与数组的顺序一致
      inverse: true,
      show: true,
      // 不显示y轴线和刻度
      axisLine: {
        show: false
      },
      axisTick: {
        show: false
      },
      // 将刻度标签文字设置为白色
      axisLabel: {
        color: "#fff"
      },
      data: [4471, 1418, 610, 607, 481]
    }],
    series: [{
        // 第一组柱子（条状）
        name: '条',
        type: 'bar',
        // 柱子之间的距离
        barCategoryGap: 50,
        // 柱子的宽度
        barWidth: 10,
        // 层级 相当于z-index
        yAxisIndex: 0,
        // 柱子更改样式
        itemStyle: {
          barBorderRadius: 20,
          // 此时的color可以修改柱子的颜色
          color: function (params) {
            // params 传进来的是柱子的对象
            // dataIndex 是当前柱子的索引号
            // console.log(params);
            return myColor[params.dataIndex];
          }
        },
        data: [100, 80, 35, 35, 27],
        // 显示柱子内的百分比文字
        label: {
          show: true,
          position: "inside",
          // {c} 会自动解析为数据（data内的数据）
          formatter: "{c}%"
        }
      },
      {
        // 第二组柱子（框状 border）
        name: '框',
        type: 'bar',
        // 柱子之间的距离
        barCategoryGap: 50,
        // 柱子的宽度
        barWidth: 14,
        // 层级 相当于z-index
        yAxisIndex: 1,
        // 柱子修改样式
        itemStyle: {
          color: "none",
          borderColor: "#00c1de",
          borderWidth: 2,
          barBorderRadius: 15,
        },
        data: [100, 100, 100, 100, 100]
      }
    ]
  };
  // 3.把配置项给实例对象
  myChart.setOption(option);

  // 4.让图表随屏幕自适应
  window.addEventListener('resize', function () {
    myChart.resize();
  })

  
  
})();

// 情感变化预警模块
(function () {
  var myChart = echarts.init(document.querySelector('.line2 .chart'));

  var option = {
    tooltip: {
      trigger: 'axis',
    },
    legend: {
      top: "0%",
      textStyle: {
        color: "rgba(255,255,255,.5)",
        fontSize: "12"
      }
    },
    grid: {
      top: '30',
      left: '10',
      right: '30',
      bottom: '10',
      containLabel: true
    },
    xAxis: [{
      type: 'category',
      boundaryGap: false,
      // 文本颜色为rgba(255,255,255,.6)  文字大小为 12
      axisLabel: {
        textStyle: {
          color: "rgba(255,255,255,.6)",
          fontSize: 12
        }
      },
      // x轴线的颜色为   rgba(255,255,255,.2)
      axisLine: {
        lineStyle: {
          color: "rgba(255,255,255,.2)"
        }
      },
      data: ['1月','2月','3月','4月','5月','6月','7月','8月']
    }],
    yAxis: [{
      type: 'value',
      axisTick: {
        // 不显示刻度线
        show: false
      },
      axisLine: {
        lineStyle: {
          color: "rgba(255,255,255,.1)"
        }
      },
      axisLabel: {
        textStyle: {
          color: "rgba(255,255,255,.6)",
          fontSize: 12
        }
      },
      // 修改分割线的颜色
      splitLine: {
        lineStyle: {
          color: "rgba(255,255,255,.1)"
        }
      }
    }],
    series: [{
        name: '正面评论',
        type: 'line',
        smooth: true, // 圆滑的线
        // 单独修改当前线条的样式
        lineStyle: {
          color: "#0184d5",
          width: 2
        },
        // 填充区域渐变透明颜色
        areaStyle: {
          color: new echarts.graphic.LinearGradient(
            0,
            0,
            0,
            1,
            [{
                offset: 0,
                color: "rgba(1, 132, 213, 0.4)" // 渐变色的起始颜色
              },
              {
                offset: 0.8,
                color: "rgba(1, 132, 213, 0.1)" // 渐变线的结束颜色
              }
            ],
            false
          ),
          shadowColor: "rgba(0, 0, 0, 0.1)"
        },
        // 拐点设置为小圆点
        symbol: 'circle',
        // 设置拐点大小
        symbolSize: 5,
        // 开始不显示拐点， 鼠标经过显示
        showSymbol: false,
        // 设置拐点颜色以及边框
        itemStyle: {
          color: "#0184d5",
          borderColor: "rgba(221, 220, 107, .1)",
          borderWidth: 12
        },
        data: [18,26,18,32,31,28,54,49,18]
      },
      {
        name: "负面评论",
        type: "line",
        smooth: true,
        lineStyle: {
          normal: {
            color: "#b42227ff",
            width: 2
          }
        },
        areaStyle: {
          normal: {
            color: new echarts.graphic.LinearGradient(
              0,
              0,
              0,
              1,
              [{
                  offset: 0,
                  color: "rgba(0, 216, 135, 0.4)"
                },
                {
                  offset: 0.8,
                  color: "rgba(0, 216, 135, 0.1)"
                }
              ],
              false
            ),
            shadowColor: "rgba(0, 0, 0, 0.1)"
          }
        },
        // 设置拐点 小圆点
        symbol: "circle",
        // 拐点大小
        symbolSize: 5,
        // 设置拐点颜色以及边框
        itemStyle: {
          color: "#00d887",
          borderColor: "rgba(221, 220, 107, .1)",
          borderWidth: 12
        },
        // 开始不显示拐点， 鼠标经过显示
        showSymbol: false,
        data: [1,1,2,4,4,2,7,11]
      }
    ]
  };

  myChart.setOption(option);

  window.addEventListener('resize', function () {
    myChart.resize();
  })
})();

// 评分预警模块
(function () {
  var myChart = echarts.init(document.querySelector(".pie .chart"));
  option = {
  tooltip: {
    trigger: 'item'
  },
  color: [
  '#00cfff', '#006ced', '#ffe000', '#ffa800', '#ff5b00'
  ],
  legend: {
    bottom: 0,                  // 底部居中
    left: 'center',             // 保证居中
    itemWidth: 10,              // 图例小方块宽度
    itemHeight: 10,             // 图例小方块高度
    icon: "circle",             // 改成圆点样式
    textStyle: {
      color: "rgba(255,255,255,.5)", // 字体颜色半透明白
      fontSize: 20                   // 字体大小
    }
  },
  series: [
    {
      name: 'Access From',
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      padAngle: 5,
      itemStyle: {
        borderRadius: 10
      },
      label: {
        show: false,
        position: 'center'
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 40,
          fontWeight: 'bold'
        }
      },
      labelLine: {
        show: false
      },
     data: [{
                value: 57.4,
                name: '超棒'
            },
            {
                value: 35,
                name: '满意'
            },
            {
                value: 4.6,
                name: '不错'
            },
            {
                value: 2.8,
                name: '一般'
            },
            {
                value: 0.2,
                name: '不佳'
            },
        ]
    }
  ]
};
  myChart.setOption(option);
  window.addEventListener('resize', function () {
    myChart.resize();
  })
})();

// 省外情感分布
(function () {
  var myChart = echarts.init(document.querySelector('.pie2 .chart'));
  var option = {
    color: ['#60cda0', '#ed8884', '#ff9f7f', '#0096ff', '#9fe6b8', '#32c5e9', '#1d9dff'],
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b} : {c} ({d}%)'
    },
    legend: {
      bottom: 0,
      itemWidth: 10,
      itemHeight: 10,
      textStyle: {
        color: "rgba(255,255,255,.5)",
        fontSize: 10
      }
    },
    series: [{
      name: '地区分布',
      type: 'pie',
      radius: ["10%", "60%"],
      center: ['50%', '40%'],
      // 半径模式  area面积模式
      roseType: 'radius',
      // 图形的文字标签
      label: {
        fontsize: 10
      },
      // 引导线调整
      labelLine: {
        // 连接扇形图线长(斜线)
        length: 6,
        // 连接文字线长(横线)
        length2: 8
      },
      data: [
        {
          value: 63,
          name: '广东'
        },
        {
          value: 48,
          name: '上海'
        },
        {
          value: 34,
          name: '北京'
        },
        {
          value: 30,
          name: '江苏'
        },
        {
          value: 29,
          name: '四川'
        },
        {
          value: 22,
          name: '浙江'
        },
        {
          value: 17,
          name: '福建'
        }
      ]
    }]
  };

  myChart.setOption(option);
  window.addEventListener('resize', function () {
    myChart.resize();
  })
})();



// 中国地图模块
(function () {
  var myChart = echarts.init(document.querySelector(".map .chart"));

  var name_title 
var subname 
var nameColor
var name_fontFamily 
var subname_fontSize = 15
var name_fontSize = 18
var mapName = 'china'
var data = [
            {name:"北京",value:34},
            {name:"天津",value:11},
            {name:"河北",value:7},
            {name:"山西",value:6},
            {name:"内蒙古",value:3},
            {name:"辽宁",value:15},
            {name:"吉林",value:3},
            {name:"黑龙江",value:5},
            {name:"上海",value:48},
            {name:"江苏",value:30},
            {name:"浙江",value:22},
            {name:"安徽",value:10},
            {name:"福建",value:17},
            {name:"江西",value:5},
            {name:"山东",value:16},
            {name:"河南",value:11},
            {name:"湖北",value:12},
            {name:"湖南",value:13},
            {name:"重庆",value:8},
            {name:"四川",value:29},
            {name:"贵州",value:11},
            {name:"云南",value:446},
            {name:"西藏",value:1},
            {name:"陕西",value:8},
            {name:"甘肃",value:3},
            {name:"青海",value:5},
            {name:"宁夏",value:0}, 
            {name:"新疆",value:3},
            {name:"广东",value:63},
            {name:"广西",value:16},
            {name:"海南",value:3},
        ]

    
var geoCoordMap = {};
var toolTipData = [ 
    {name:"北京",value:[{name:"正面",value:34},{name:"负面",value:4}]},
    {name:"天津",value:[{name:"正面",value:11},{name:"负面",value:4}]},
    {name:"河北",value:[{name:"正面",value:7},{name:"负面",value:2}]},
    {name:"山西",value:[{name:"正面",value:6},{name:"负面",value:2}]},
    {name:"内蒙古",value:[{name:"正面",value:3},{name:"负面",value:0}]},
    {name:"辽宁",value:[{name:"正面",value:15},{name:"负面",value:1}]},
    {name:"吉林",value:[{name:"正面",value:3},{name:"负面",value:0}]},
    {name:"黑龙江",value:[{name:"正面",value:5},{name:"负面",value:0}]},
    {name:"上海",value:[{name:"正面",value:48},{name:"负面",value:12}]},
    {name:"江苏",value:[{name:"正面",value:30},{name:"负面",value:6}]},
    {name:"浙江",value:[{name:"正面",value:22},{name:"负面",value:3}]},
    {name:"安徽",value:[{name:"正面",value:10},{name:"负面",value:0}]},
    {name:"福建",value:[{name:"正面",value:17},{name:"负面",value:2}]},
    {name:"江西",value:[{name:"正面",value:5},{name:"负面",value:0}]},
    {name:"山东",value:[{name:"正面",value:16},{name:"负面",value:1}]},
    {name:"河南",value:[{name:"正面",value:11},{name:"负面",value:2}]},
    {name:"湖北",value:[{name:"正面",value:12},{name:"负面",value:1}]},
    {name:"湖南",value:[{name:"正面",value:13},{name:"负面",value:2}]},
    {name:"重庆",value:[{name:"正面",value:8},{name:"负面",value:3}]},
    {name:"四川",value:[{name:"正面",value:29},{name:"负面",value:4}]},
    {name:"贵州",value:[{name:"正面",value:11},{name:"负面",value:4}]},
    {name:"云南",value:[{name:"正面",value:446},{name:"负面",value:92}]},
    {name:"西藏",value:[{name:"正面",value:1},{name:"负面",value:1}]},
    {name:"陕西",value:[{name:"正面",value:8},{name:"负面",value:2}]},
    {name:"甘肃",value:[{name:"正面",value:3},{name:"负面",value:0}]},
    {name:"青海",value:[{name:"正面",value:5},{name:"负面",value:0}]},
    {name:"宁夏",value:[{name:"正面",value:0},{name:"负面",value:0}]},  // 表格里没有，填0
    {name:"新疆",value:[{name:"正面",value:3},{name:"负面",value:0}]},
    {name:"广东",value:[{name:"正面",value:63},{name:"负面",value:8}]},
    {name:"广西",value:[{name:"正面",value:16},{name:"负面",value:3}]},
    {name:"海南",value:[{name:"正面",value:3},{name:"负面",value:0}]},
    
    ];

/*获取地图数据*/
myChart.showLoading();
var mapFeatures = echarts.getMap(mapName).geoJson.features;
myChart.hideLoading();
mapFeatures.forEach(function(v) {
    // 地区名称
    var name = v.properties.name;
    // 地区经纬度
    geoCoordMap[name] = v.properties.cp;

});

// console.log("============geoCoordMap===================")
// console.log(geoCoordMap)
// console.log("================data======================")
console.log(data)
console.log(toolTipData)
var max = 480,
    min = 9; // todo 
var maxSize4Pin = 100,
    minSize4Pin = 20;

var convertData = function(data) {
    var res = [];
    for (var i = 0; i < data.length; i++) {
        var geoCoord = geoCoordMap[data[i].name];
        if (geoCoord) {
            res.push({
                name: data[i].name,
                value: geoCoord.concat(data[i].value),
            });
        }
    }
    return res;
};
option = {
    title: {
        text: name_title,
        subtext: subname,
        x: 'center',
        textStyle: {
            color: nameColor,
            fontFamily: name_fontFamily,
            fontSize: name_fontSize
        },
        subtextStyle:{
            fontSize:subname_fontSize,
            fontFamily:name_fontFamily
        }
    },
    tooltip: {
        trigger: 'item',
        formatter: function(params) {
            if (typeof(params.value)[2] == "undefined") {
                var toolTiphtml = ''
                for(var i = 0;i<toolTipData.length;i++){
                    if(params.name==toolTipData[i].name){
                        toolTiphtml += toolTipData[i].name+':<br>'
                        for(var j = 0;j<toolTipData[i].value.length;j++){
                            toolTiphtml+=toolTipData[i].value[j].name+':'+toolTipData[i].value[j].value+"<br>"
                        }
                    }
                }
                console.log(toolTiphtml)
                // console.log(convertData(data))
                return toolTiphtml;
            } else {
                var toolTiphtml = ''
                for(var i = 0;i<toolTipData.length;i++){
                    if(params.name==toolTipData[i].name){
                        toolTiphtml += toolTipData[i].name+':<br>'
                        for(var j = 0;j<toolTipData[i].value.length;j++){
                            toolTiphtml+=toolTipData[i].value[j].name+':'+toolTipData[i].value[j].value+"<br>"
                        }
                    }
                }
                console.log(toolTiphtml)
                // console.log(convertData(data))
                return toolTiphtml;
            }
        }
    },
    // legend: {
    //     orient: 'vertical',
    //     y: 'bottom',
    //     x: 'right',
    //     data: ['credit_pm2.5'],
    //     textStyle: {
    //         color: '#fff'
    //     }
    // },
    
    
    geo: {
        show: true,
        map: mapName,
        zoom: 1.2, 
        label: {
            normal: {
                show: false
            },
            emphasis: {
                show: false,
            }
        },
        roam: true,
        itemStyle: {
            normal: {
                areaColor: '#2B91B7',
                borderColor: '#3B5077',
            },
            emphasis: {
                areaColor: '#2B91B7',
            }
        }
    },
    series: [{
            name: '散点',
            type: 'scatter',
            coordinateSystem: 'geo',
            data: convertData(data),
            symbolSize: function(val) {
                return val[2] / 10;
            },
            label: {
                normal: {
                    formatter: '{b}',
                    position: 'right',
                    show: true
                },
                emphasis: {
                    show: true
                }
            },
            itemStyle: {
                normal: {
                    color: '#05C3F9'
                }
            }
        },
        {
            type: 'map',
            map: mapName,
            geoIndex: 0,
            aspectScale: 0.75, //长宽比
            showLegendSymbol: false, // 存在legend时显示
            label: {
                normal: {
                    show: true
                },
                emphasis: {
                    show: false,
                    textStyle: {
                        color: '#fff'
                    }
                }
            },
            roam: true,
            itemStyle: {
                normal: {
                    areaColor: '#031525',
                    borderColor: '#3B5077',
                },
                emphasis: {
                    areaColor: '#2B91B7'
                }
            },
            animation: false,
            data: data
        },
        {
            name: '点',
            type: 'scatter',
            coordinateSystem: 'geo',
            symbol: 'pin', //气泡
            symbolSize: function(val) {
                var a = (maxSize4Pin - minSize4Pin) / (max - min);
                var b = minSize4Pin - a * min;
                b = maxSize4Pin - a * max;
                return a * val[2] + b;
            },
            label: {
                normal: {
                    show: true,
                    textStyle: {
                        color: '#fff',
                        fontSize: 9,
                    }
                }
            },
            itemStyle: {
                normal: {
                    color: '#F62157', //标志颜色
                }
            },
            zlevel: 6,
            data: convertData(data),
        },
        {
            name: 'Top 5',
            type: 'effectScatter',
            coordinateSystem: 'geo',
            data: convertData(data.sort(function(a, b) {
                return b.value - a.value;
            }).slice(0, 5)),
            symbolSize: function(val) {
                return val[2] / 10;
            },
            showEffectOn: 'render',
            rippleEffect: {
                brushType: 'stroke'
            },
            hoverAnimation: true,
            label: {
                normal: {
                    formatter: '{b}',
                    position: 'right',
                    show: true
                }
            },
            itemStyle: {
                normal: {
                    color: 'yellow',
                    shadowBlur: 10,
                    shadowColor: 'yellow'
                }
            },
            zlevel: 1
        },

    ]
};
  
  myChart.setOption(option);
  window.addEventListener("resize", function () {
    myChart.resize();
  });
})();
