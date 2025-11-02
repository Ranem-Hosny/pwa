const cacheName="our-PWA"
const cachesFiles=[
    "/",
    "/index.html",
    "/script.js",
    "/styles.css"
]
self.addEventListener("install",(event)=>{
    console.log("installed");
    self.skipWaiting()
    event.waitUntil(
        caches.open(cacheName).then(cache=>{
            cache.addAll(cachesFiles)
        })
    )
})
self.addEventListener("activate",()=>{
    console.log("activated");
    
})

self.addEventListener("fetch",(event)=>{
    console.log( "request send to:", event.request.url);
    event.respondWith(
        caches.match(event.request.url).then(res=> res || fetch(event.request.url))
        )
})

