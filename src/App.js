import logo from "./logo.svg";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import getLessons from "./features/lesson";

function App() {
  const data = getLessons();
  return (
    <div classNeme="App">
      <Header />
      <table border={"1"}>
        <tr>
          <th>日付</th>
          <th>時間</th>
          <th>メニュー</th>
          <th>予約者</th>
        </tr>
        {data.map((d) => (
          <tr>
            <td rowSpan={d.lessons.length}>{d.date}</td>
            {d.lessons.map((l) => (
              <tr>
                <td rowSpan={l.members.length}>{l.time}</td>

                {l.members.map((m) => (
                  <tr>
                    <td>{m.menu}</td>
                    <td>{m.name}</td>
                  </tr>
                ))}
              </tr>
            ))}
            <td>a</td>
            <td>b</td>
          </tr>
        ))}
      </table>
      <Footer />
    </div>
  );
}

export default App;
