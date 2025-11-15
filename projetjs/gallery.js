window.onload = addTabFocus;

function addTabFocus() {
    console.log("onload event triggered");
    var images = document.querySelectorAll(".preview");
    for (var i = 0; i < images.length; i++) {
        images[i].setAttribute("tabindex", "0");
        images[i].addEventListener("mouseover", function () {
            upDate(this);
        });
        images[i].addEventListener("mouseleave", function () {
            undo();
        });
        images[i].addEventListener("focus", function () {
            console.log("focus event triggered");
            upDate(this);
        });
        images[i].addEventListener("blur", function () {
            console.log("blur event triggered");
            undo();
        });
    }
}

function upDate(previewPic) {
    console.log("update triggered");
    var imageDiv = document.getElementById("image");
    imageDiv.innerHTML = previewPic.alt;
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
    console.log("undo triggered");
    var imageDiv = document.getElementById("image");
    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Hover over or tab to an image below to display it here.";
}
