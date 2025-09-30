$(function(){
    $('.emptyspace').click(function(){
      $('.button').hide()
      $('.allwrap').show()
    })

    $('.swiper-slide').click(function(){
        $('.page').show()
        $('body').css('overflow', 'hidden');
    })
    $('.exit').click(function(){
      $('.page').hide()
      $('.allwrap').show()
      $('body').css('overflow', 'auto');
    })
})

