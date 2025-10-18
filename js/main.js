const userApi = "https://jsonplaceholder.typicode.com/users";
const postsApi = "https://jsonplaceholder.typicode.com/posts";
const productsApi = "https://fakestoreapi.com/products";

async function getDate(api) {
    const response = await fetch(api);
    const data = await response.json();
    
    return data; 
}

async function postData(api, data) {
    response = await fetch(api, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    const responseData = await response.json();
    return responseData;
}

//1
async function getUsers(api) {
    const users = await getDate(api) 

    for (const user of users) {
        console.log(user.name); 
    }
}

getUsers(userApi);

//2
async function getPosts(api) {
    const posts = await getDate(api);

    const postList = document.getElementById("post-list");

        posts.forEach(post => {
            const listItem = document.createElement("li");

            listItem.textContent = post.title;

            postList.appendChild(listItem);
        });
}
getPosts(postsApi);

//3
const newPost = {
    title: "My first post",
    body: "Hello world!",
    userId: 1
};

async function postPosts(api, data) {
    const response = await postData(api,data);

    console.log(response);
}

postPosts(postsApi, newPost)

//4
async function renderProducts(api) {
    const products = await getDate(api);
    const container = document.querySelector('.products-container');

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'card';

        card.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.title}" />
            </div>
            <div class="title">
                <h3>${product.title}</h3>
            </div>
            
            <div class="price">
                <p>${product.price}$</p>
            </div>
        `;

        container.appendChild(card);
    });
}

renderProducts(productsApi);