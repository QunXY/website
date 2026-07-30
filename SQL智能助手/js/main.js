// 产品界面截图切换
(function () {
  var tabs = document.querySelectorAll('.showcase-tabs .tab');
  var img = document.getElementById('showcase-img');
  var caption = document.getElementById('showcase-caption');

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      img.style.opacity = '0';
      var next = new Image();
      next.onload = function () {
        img.src = tab.dataset.shot;
        img.style.opacity = '1';
      };
      next.src = tab.dataset.shot;
      caption.textContent = tab.dataset.caption;
    });
  });

  // 预加载所有截图，切换零等待
  tabs.forEach(function (tab) {
    var pre = new Image();
    pre.src = tab.dataset.shot;
  });
})();
