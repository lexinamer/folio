$(document).ready(function() {
  // Set up variables
  var ul = $('<ul></ul>').addClass('socialpeek');
  var social = $('.social');
  var link = $('.social a');

  // Map through social links to create label
  $(link).each(function() {
    var attr = $(this).attr('aria-label');
    var li = $('<li></li>').text(attr);
    $(ul).append(li);
  });
  $(social).append(ul);

  // Attach label on hover
  $(link).hover(function() {
    var name = $(this).attr('aria-label');
    $('.socialpeek li').each(function() {
      var li = $(this);
      if (name == li.text()) {
        $(li).css('opacity', '1');
      }
    });
    }, function() {
      $('.socialpeek li').css('opacity', '0');
  })
});
