
import News from './News';

const NewsArr = [
  { title: 'כבוד התורה', content: 'הפגנת ענק על אסירי עולם התורה וכבוד התורה שחולל ע"י מדינת ישראל' },
  { title: 'שוק ההיטק בישראל', content: 'לימודי ההיטק בישראל הנחשקים ביותר אע"פ שמקומות עבודה אין!!!' },
  { title: 'דירות בישראל', content: 'קצב הבניה בישראל אינו פרופורציונלי ביחס לקצב גידול האוכלוסיה' },
];

function App() {
  return (
    <div className="newspaper-container">
      <h1>העיתון היומי</h1>
      {NewsArr.map((newsItem, index) => (
        <News key={index} title={newsItem.title} content={newsItem.content} />
      ))}
    </div>
  );
}

export default App;
