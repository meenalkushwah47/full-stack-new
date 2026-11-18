function add(fn){
    let obj = {};
    return function(x,y){
        let key = `${x},${y}`;
        if(obj.hasOwnProperty(key)){
            console.log('from cache');
            return obj[key];
        }
        let res = fn(x,y);
        obj[key] = res;
        return res;
    }
}

const myAddfn = add((a,b) => { return a+b });

console.log(myAddfn(10,20));
console.log(myAddfn(10,20));