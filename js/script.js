$(function() {
    $('#js-hamburger').on('click', function() {
        $(this).toggleClass('open');
        $('.header-nav').toggleClass('open');
    });
});


const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // 画面に入ったら「is-visible」クラスを足す
        entry.target.classList.add('is-visible');
      }
    });
  });
  
  // 「data-animate」という属性を持っている要素をすべて監視する
  document.querySelectorAll('[data-animate]').forEach(el => {
    observer.observe(el);
  });

  $(function () {
    $('a[href^="#"]').click(function () {
      var href = $(this).attr("href");
      var target = $(href == "#" || href == "" ? 'html' : href);
      var position = target.offset().top;
  　　 var speed = 500;
      $("html, body").animate({
        scrollTop: position
      }, speed, "swing");
      return false;
    });
  });


  window.addEventListener('scroll', () => {
    const btn = document.querySelector('.burger-btn');
    // 50px以上スクロールしたら 'scrolled' クラスを追加、戻ったら削除
    if (window.scrollY > 50) {
      btn.classList.add('scrolled');
    } else {
      btn.classList.remove('scrolled');
    }
  });


  const btn = document.querySelector('.burger-btn');
  const nav = document.querySelector('.header-nav');
  const navLinks = document.querySelectorAll('.header-nav a'); // メニュー内のリンクを全部取得



  // 2. 追加：メニュー内のリンクをクリックしたら閉じる
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    btn.classList.remove('open'); // openクラスを消す
    nav.classList.remove('open'); // openクラスを消す
  });
});