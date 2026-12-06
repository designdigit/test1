$(function(){
	$("#gnb > ul > li").hover(
		function(){
			$(this).children("ul").slideDown(300);
		},
		function(){
			$(this).children("ul").stop().slideUp(300);
		}
	);

	$("#gnb > ul > li").focusin(function(){
		$(this).addClass("active");
		$(this).children("ul").slideDown(300);
	});

	$("#gnb li li:last-child").focusout(function(){
		$(this).parent().parent().removeClass("active");
		$(this).parent().slideUp(300);
	});

	// { left: ($(window).width()-600)*-1 }
	// { left: (window.innerWidth-600)*-1 }

	setInterval(function(){
		$(".slider ul").animate({ left: $(".slider").width() * -1 }, 500, function(){
			$(".slider ul").append($(".slider li:first-child"));
			$(".slider ul").css({ left: 0 });
		});
	}, 3000);

	$(".notice li:first-child a").click(function(){
		$(".pop").addClass("active");
		$(".pop .close").focus();
	});

	$(".pop .close").click(function(){
		$(".pop").removeClass("active");
		$(".notice li:first-child a").focus();
	});
});