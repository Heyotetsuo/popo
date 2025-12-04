const { Geolocation } = window.Capacitor.Plugins;
const textEl = document.querySelector( ".current-position" );
const POS = { lat: 0, long: 0 };

async function updatePos()
{
        var { coords } = await Geolocation.getCurrentPosition({});
        POS.lat = coords.latitude;
        POS.long = coords.longitude;
        POS.zoom = coords.accuracy;
        console.log( "POS", POS );
}
async function report()
{
        const { coords } = await Geolocation.getCurrentPosition({});
        try {
                await fetch(
                        "https://heyotetsuo.com/popo/report.php" +
                        "?lat=" + POS.lat +
                        "&long=" + POS.long  +
                        "&accuracy=" + POS.accuracy
                );
        } catch(e) {
                console.error( e.toString() );
                textEl.innerHTML = e.toString();
                return;
        }
        textEl.innerHTML = coords.latitude + "<br>" + coords.longitude;
}



function initMap()
{
        const map = L.map('map').setView([POS.lat, POS.long], 19);
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    maxZoom: 19,
                    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);
}
async function init()
{
        await updatePos();
        setInterval( updatePos, 15_000 );
        initMap();
        const el = document.querySelector( ".report-btn" );
        el.addEventListener( "click", report );
}
async function main()
{
        await init();
}
main();
