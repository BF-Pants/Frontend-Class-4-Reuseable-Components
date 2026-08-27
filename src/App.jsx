import './App.css'
import Button from "./Components/Buttons/Nav-Button.jsx";
import Bag1 from "./assets/bag_1.png"
import Bag2 from "./assets/bag_2.png"
import Bag3 from "./assets/bag_3.png"
import Bag4 from "./assets/bag_4.png"
import ProductMain from "./Components/Products/Product-main.jsx";
import Brand from "./assets/brand.png"
import OurStory from "./assets/our_story.png"
import FootTile from "./Components/Tiles/Footer-Tiles.jsx"
function App() {
  return (
      <>
        <h1>Handbags & Purses</h1>
        <nav>
          <Button
              onClick={() => console.log("to the collection")}
              text="to the collection"/>
          <Button
              onClick={() => console.log("shop all bags")}
              text="shop all bags"/>
          <Button text="pre-orders" disabled={true}/>
        </nav>
        <main>
          <ProductMain
              label="Best Seller"
              img={Bag1}
              name="The handy bag"
              price="€400,-"
          />
          <ProductMain
              label="Best Seller"
              img={Bag2}
              name="The stylish bag"
              price="€250,-"
          />
          <ProductMain
              label="New collection"
              img={Bag3}
              name="The simple bag"
              price="€300,-"
          />
          <ProductMain
              label="New collection"
              img={Bag4}
              name="The trendy bag"
              price="€150,-"
          />
        </main>
        <footer>
          <FootTile
              title="The Brand"
              paragraphs={['Lorem ipsum dolor sit amet. Sit adipisci voluptatum est rerum nobis ab nulla voluptatem eum pariatur\n' +
              'repellendus et rerum inventore ab possimus aperiam ut possimus odit!','Lorem ipsum dolor sit amet. Sit adipisci voluptatum est rerum nobis ab nulla voluptatem eum pariatur\n' +
              'repellendus et rerum inventore ab possimus aperiam ut possimus odit!'
              ]}
          />

          <FootTile
              title="the-brand-logo"
              img={Brand}
          />
          <FootTile
              title="photo-of-designers"
              img={OurStory}
          />
          <FootTile
              title="Our Story"
              paragraphs={['Lorem ipsum dolor sit amet. Sit adipisci voluptatum est rerum nobis ab nulla voluptatem eum pariatur repellendus et rerum inventore ab possimus aperiam ut possimus odit!']}
          />
        </footer>
      </>
  );
}

export default App
