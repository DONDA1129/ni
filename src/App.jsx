import './style.css';

const App = () => {
  const handleSearch = (e) => {
    e.preventDefault();
    const input = document.querySelector('.search-input');
    const keyword = input.value.trim();
    if (keyword) {
      window.open(`https://www.baidu.com/s?wd=${encodeURIComponent(keyword)}`, '_blank');
    }
  };

  return (
    <div className="app">
      <h1 className="logo">小百度</h1>
      <form onSubmit={handleSearch} className="search-box">
        <input
          type="text"
          placeholder="请输入搜索关键词"
          className="search-input"
        />
        <button type="submit" className="search-button">百度一下</button>
      </form>
    </div>
  );
};

export default App;