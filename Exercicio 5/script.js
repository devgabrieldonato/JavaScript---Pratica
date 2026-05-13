// localiza
const btnLocalizar = document.getElementById("localiza");
btnLocalizar.addEventListener("click", () => {
    //função para exibir a posição
    function showposition(position){
        let latitude = position.coords.latitude;
        let longitude = position.coords.longitude;
        console.log("Latitude: "+ latitude + "Longitude: "+ longitude);
        window.alert("Latitude: " + latitude + " | Longitude: " + longitude);
    }
    navigator.geolocation.getCurrentPosition(showposition);
})
