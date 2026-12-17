(function () {
  var style = getComputedStyle(document.documentElement);
  var accent = style.getPropertyValue('--accent').trim();
  var accent2 = style.getPropertyValue('--accent2').trim();
  var ink = style.getPropertyValue('--ink').trim();
  var muted = style.getPropertyValue('--muted').trim();
  var rule = style.getPropertyValue('--rule').trim();
  var bg2 = style.getPropertyValue('--bg2').trim();

  // --- Chart: 六方向匹配度 ---
  var el = document.getElementById('chart-match');
  if (!el) return;

  var rows = [
    { name: 'AI Agent / 大模型应用', value: 95, salary: '30–60K · 15–18 薪', note: '主攻线' },
    { name: '家装 / 家居数字化', value: 92, salary: '20–40K · 13–15 薪', note: '保底线' },
    { name: 'AIGC / 图像生成', value: 88, salary: '25–50K · 14–16 薪', note: '次主攻' },
    { name: 'B 端 SaaS / 商家平台', value: 84, salary: '20–40K · 14 薪', note: '稳健线' },
    { name: '语音 / 智能座舱', value: 82, salary: '25–60K · 14–16 薪', note: '差异化' },
    { name: '交易 / 支付 / 清结算', value: 78, salary: '20–40K · 14 薪', note: '护城河' }
  ];

  var chart = echarts.init(el, null, { renderer: 'svg' });
  chart.setOption({
    animation: false,
    grid: { left: 8, right: 64, top: 16, bottom: 20, containLabel: true },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      appendToBody: true,
      backgroundColor: bg2,
      borderColor: rule,
      textStyle: { color: ink, fontSize: 13 },
      formatter: function (p) {
        var d = rows[p[0].dataIndex];
        return '<strong>' + d.name + '</strong><br/>匹配度：' + d.value + ' 分<br/>薪资带宽：' + d.salary + '<br/>定位：' + d.note;
      }
    },
    xAxis: {
      type: 'value',
      max: 100,
      axisLabel: { color: muted, fontSize: 12 },
      axisLine: { show: false },
      splitLine: { lineStyle: { color: rule, type: 'dashed' } }
    },
    yAxis: {
      type: 'category',
      inverse: true,
      data: rows.map(function (d) { return d.name; }),
      axisLabel: { color: ink, fontSize: 13, fontWeight: 600 },
      axisLine: { show: false },
      axisTick: { show: false }
    },
    series: [{
      type: 'bar',
      data: rows.map(function (d, i) {
        return {
          value: d.value,
          itemStyle: {
            color: i === 0 ? accent2 : (i === 1 ? accent : accent + '99'),
            borderRadius: [0, 3, 3, 0]
          }
        };
      }),
      barWidth: '52%',
      label: {
        show: true,
        position: 'right',
        formatter: '{c} 分',
        color: ink,
        fontSize: 12,
        fontWeight: 700
      }
    }]
  });
  window.addEventListener('resize', function () { chart.resize(); });
})();
