
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/Layout';
import { InputSelection } from './features/input/InputSelection';
import { LinkInput } from './features/input/LinkInput';
import { PasteInput } from './features/input/PasteInput';
import { PdfUploader } from './features/input/PdfUploader';
import { Library } from './features/library/Library';
import { Reader } from './features/reader/Reader';
import { Results } from './features/reader/Results';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<InputSelection />} />
            <Route path="library" element={<Library />} />
            <Route path="read" element={<Reader />} />
            <Route path="results" element={<Results />} />
            <Route path="paste" element={<PasteInput />} />
            <Route path="upload" element={<PdfUploader />} />
            <Route path="link" element={<LinkInput />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
