$(document).ready(function () {
    var envelope = $("#envelope");
    var btn_open = $("#open");
    var btn_reset = $("#reset");
    var msc = document.getElementById("laguLatar");
    var linkUndangan = $("#container-link");

    function open() {
        envelope.addClass("open").removeClass("close");
        if (msc) {
            msc.play();
        }
        setTimeout(() => {
            linkUndangan.fadeIn();
        }, 3000);
    }

    function close() {
        envelope.addClass("close").removeClass("open");
        if (msc) {
            msc.pause();
            msc.currentTime = 0;
        }
        linkUndangan.hide();
    }

    envelope.click(open);
    btn_open.click(open);
    btn_reset.click(close);

    $(".btn-undangan-baru").click(function() {
        if (msc) {
            msc.pause();
            msc.currentTime = 0;
        }
    });
});