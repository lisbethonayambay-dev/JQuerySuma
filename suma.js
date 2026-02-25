

$("#btn_sumar").click(function(){
    var n1 = $("#n1").val();
    var n2 = $("#n2").val();
    var suma = parseInt(n1) + parseInt(n2);
   
    $("#txt_suma").val(suma);

    $("#txt_suma").show(2000);
    $("#txt_suma").hide(1000);

    $("#txt_suma").fadeIn(2000);
    $("#txt_suma").fadeOut(1000);

});