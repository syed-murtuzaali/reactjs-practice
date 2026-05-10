import Books from "../Books";
import Layout from "../Layout";

const books = [
  {
    image: '/assets/img/1.webp',
    title: 'Python',
    price: 400,
  },

  {
    image: '/assets/img/2.webp',
    title: 'react',
    price: 200,
  },

  {
    image: '/assets/img/3.webp',
    title: 'java',
    price: 200,
  },

  {
    image: '/assets/img/4.webp',
    title: '.net',
    price: 200,
  }
]

const Trending = [
    {
        image: '/assets/img/2.webp',
    title: 'react',
    price: 200,
    },

     {
    image: '/assets/img/4.webp',
    title: '.net',
    price: 200,
  },

  {
    image: '/assets/img/3.webp',
    title: 'java',
    price: 200,
  },
]

const Home = () =>{
    return (
           <Layout title="Home-Page">
                <Books books={books} title="Book-List" />
                <Books books={Trending} title="Trending Book-List" />
           </Layout>
    )
}

export default Home;