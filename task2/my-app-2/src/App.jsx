import Card from './Card';
import Section from './Section';
import ProductList from './ProductList';

function App() {
    return (
      <>
        <Card title="First Card" className="highlight">
          <p>This is the first card.</p>
        </Card>

        <Card title="Second Card">
          <p>This is the second card.</p>
        </Card>

        <hr />

        <Section title="Product List">
          <ProductList />
        </Section>
      </>
    );
}

export default App;