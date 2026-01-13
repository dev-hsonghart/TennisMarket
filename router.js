function route(pathname, handle, response, productId){
    console.log(`pathname : ${pathname}`);

    // handle 객체 안에 해당 주소(key)가 진짜 있는지 확인
    if (typeof handle[pathname] === 'function') {
        handle[pathname](response, productId);
    } else {
        // favicon.ico 같은 모르는 주소가 오면 그냥 무시하고 로그만 찍음
        // console.log("No request handler found for " + pathname);
        response.writeHead(404, {'Content-Type' : 'text/html'});
        response.write('404 not found');        
        response.end();
    }
}

exports.route = route;