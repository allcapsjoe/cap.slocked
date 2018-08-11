/**
 * @author JOE Apple
 */

  $(document).ready(function (){
				
				$(".btn-action").click(function() {
					var actType = $(this).attr('id');
					var theWords =  $.trim($("#thebox").val());
					
					if(theWords.length == 0){
						$(".alert-warned").show().addClass("animated flipInX pulse").one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){
      							$(this).removeClass("animated flipInX pulse");
    						}).delay(2500).fadeOut("slow");					   	 	


				    return;}
					
					
					
					var rs = new RegExp(/\w\S*/g);
					var re = new RegExp('^[a-zA-Z]'); 
						if (actType == "l-case")
							{$("#thebox").val(theWords.toLowerCase());}
						else if (actType == "u-case")
							{$("#thebox").val(theWords.toUpperCase());}
						else if (actType == "t-case")
						    {$("#thebox").val(theWords.replace(rs, function(txt){return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();}));}
						else if (actType == "s-case")
							{$("#thebox").val(theWords.replace(/(^\w{1}|\.\s*\w{1})/gi, function(toReplace) {return toReplace.toUpperCase();}));}
						else if (actType == "rep-dspace")
							{	
								$("#thebox").val($("#thebox").val().split('-').join(' '));
							}
						else if (actType == "rep-uspace")
							{	
								$("#thebox").val($("#thebox").val().split('_').join(' '));
							}
						else if (actType == "rep-dash")
							{	
								$("#thebox").val($("#thebox").val().split(' ').join('-'));
							}
						else if (actType == "rep-unde")
							{	
								$("#thebox").val($("#thebox").val().split(' ').join('_'));
							}
						else if (actType == "m-case")
							{	theWords = theWords.toUpperCase();
								var mixedWords = "";
									for(var counter=0;counter < theWords.length;counter++){
										var foo=theWords.charAt(counter);
										if(counter % 2)
											{mixedWords += foo.toLowerCase();}
										else{mixedWords += foo;}
									}
							$("#thebox").val(mixedWords);
							}
						else
						   {console.log("nothing");}
					
					$(this).addClass("active").siblings().removeClass("active");
					$(".btn-copy").animate({opacity: "1"}, 500);
				});
				
				
				
				$('.btn-copy').zclip({
				path:'js/ZeroClipboard.swf',
				copy:function(){return $("#thebox").val();},
				afterCopy:function(){
						$(".alert-copied").show().addClass("animated fadeInLeft").one('webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend', function(){
      							$(this).removeClass("animated fadeInLeft");
    						}).delay(1500).fadeOut("slow");	
						
				}
			});
				
			 });