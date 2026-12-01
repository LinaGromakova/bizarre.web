import FeedbackForm from '@/modules/feedbackForm';
import { Background } from './Background/Background';

const ContactsPage = () => {
  return (
    <>
      <title>Обратная связь</title>
      <meta
        name='description'
        content='Модуль обратной связи для заказа персонального комикса в стиле Хирохико Араки'
      />
      <div className='w-full h-screen bg-main flex flex-col justify-center relative'>
        <Background />
        <FeedbackForm />
      </div>
    </>
  );
};
export default ContactsPage;
