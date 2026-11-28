const cafeButton = document.querySelector(".near-cafe");

if (cafeButton) {
    cafeButton.addEventListener("click", () => {
        window.open(
            "https://www.google.com/maps/search/?api=1&query=Camilio+Coffee",
            "_blank",
            "noopener,noreferrer"
        );
    });
}