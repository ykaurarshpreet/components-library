import {AlertBox} from './components/AlertBox';
import Button from './components/Button';
import ProductDisplay from './components/ProductDisplay';
import Section from './components/Section';
import UserProfileCard from './components/UserProfileCard';


function App() {
    const user = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'Software Engineer',
  avatarUrl: 'https://images.icon-icons.com/1378/PNG/512/avatardefault_92824.png'
};

const product = {
  id: '1',
  name: 'Wireless Headphones',
  price: 199.99,
  description: 'High-quality wireless headphones with noise cancellation.',
  imageUrl: 'https://m.media-amazon.com/images/I/71a1CXKHSfL._AC_SL1500_.jpg',
  inStock: true
};

  return (
    <main className='bg-stone-900 text-white h-auto p-5'>
      <h1 className='text-4xl'>Components Library</h1>

      <Section title='Section 1'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis, eius explicabo eligendi corporis id magnam quas quaerat voluptates similique accusantium distinctio quibusdam, fuga blanditiis praesentium. Laborum molestias iste asperiores error.
          </p>
      </Section>

      <Section title='Section 2'>
        <h3>Subheader</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos et, saepe voluptatibus, recusandae exercitationem impedit unde expedita error magni nam molestias minus at nisi sequi quaerat excepturi necessitatibus eius quam?
        </p>
      </Section>


      <Section title="Buttons">
        <div className='grid grid-cols-4'>

        <Button text='Click me!'/>

        <Button text='Submit' type='submit' onClick={() => console.log('Submit')}/>

        <Button text='Reset' type='reset' onClick={() => console.log('Reset')}/>

        <Button text='Disabled' type='reset' disabled={true} onClick={() => console.log('Disabled')}/>

        </div>
      </Section>

      
      
      <Section title="AlertBox">
        <div className='grid gap-2'>

<AlertBox
  type="success"
  message="Your profile has been updated successfully!"
  onClose={() => alert('Alert closed')}
>
  <p className="text-sm">You can now continue using the application.</p>
</AlertBox>

<AlertBox
  type="error"
  message="Error!"
  onClose={() => alert('Alert closed')}
>
  <p className="text-sm">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus, aut totam quod nulla soluta hic distinctio dignissimos, culpa earum facilis laborum, neque odit doloremque provident repudiandae placeat dolorem adipisci cupiditate!</p>
</AlertBox>

<AlertBox
  type="warning"
  message="Warning!"
  onClose={() => alert('Alert closed')}
>
  <p className="text-sm">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus, aut totam quod nulla soluta hic distinctio dignissimos, culpa earum facilis laborum, neque odit doloremque provident repudiandae placeat dolorem adipisci cupiditate!</p>
</AlertBox>

<AlertBox
  type="info"
  message="Info!"
  onClose={() => alert('Alert closed')}
>
  <p className="text-sm">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ducimus, aut totam quod nulla soluta hic distinctio dignissimos, culpa earum facilis laborum, neque odit doloremque provident repudiandae placeat dolorem adipisci cupiditate!</p>
</AlertBox>
</div>
</Section>


<Section title="User Profile Cards">
  
  
<UserProfileCard user={user} onEdit={() => alert('Show edit')}>
  <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. A, iure nulla tempore officiis non impedit, cupiditate dolore totam doloremque quo nesciunt modi quae vel fugit eius cum obcaecati similique quidem.</p>

 <div className="text-sm text-gray-500">
    Last login: 2 hours ago
  </div>

</UserProfileCard>

</Section>

<Section title="Product Display">
  
  <ProductDisplay
  product={product}
  showDescription={true}
  showStockStatus={true}
  onAddToCart={(productId) => alert(`Added product ${productId} to cart`)}
>
  <div className="text-sm text-gray-500">
    Free shipping available
  </div>
</ProductDisplay>
</Section>


    </main>
  );
}


export default App;