import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
function App() {
    const [count, setCount] = useState(0);
    return (_jsxs("div", { style: { padding: '20px' }, children: [_jsx("h1", { children: "VillCodInventer" }), _jsx("p", { children: "Sistema de Inventario" }), _jsxs("button", { onClick: () => setCount(count + 1), children: ["Contador: ", count] })] }));
}
export default App;
//# sourceMappingURL=App.js.map