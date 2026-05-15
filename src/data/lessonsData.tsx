import CodeBlock from '../components/CodeBlock/CodeBlock';
import EventDemo from '../components/demos/EventDemo';
import ConditionalDemo from '../components/demos/ConditionalDemo';
import ListDemo from '../components/demos/ListDemo';
import EffectDemo from '../components/demos/EffectDemo';
import FormDemo from '../components/demos/FormDemo';
import InteractiveCounter from '../components/InteractiveCounter/InteractiveCounter';
import TodoApp from '../components/demos/TodoApp';
import ReactIntroDemo from '../components/demos/ReactIntroDemo';
import PropsDemo from '../components/demos/PropsDemo';
import ECommerceApp from '../components/ECommerceApp/ECommerceApp';
import eCommerceAppCode from '../components/ECommerceApp/ECommerceApp.tsx?raw';

export const lessonsData = [
  {
    id: 'react-nedir',
    title: <span>1. <span className="text-gradient">React</span> Nedir?</span>,
    menuTitle: "1. React Nedir?",
    shortDesc: "React, kullanıcı arayüzleri oluşturmak için kullanılan açık kaynaklı bir JavaScript kütüphanesidir.",
    useCases: [
      "Tek Sayfa Uygulamaları (SPA)",
      "Dinamik Dashboardlar",
      "Mobil Uygulama Altyapısı (React Native)",
      "Hızlı ve Etkileşimli Web Siteleri"
    ],
    logicSchema: (
      <div>
        Geleneksel DOM ➔ Yavaş Güncelleme<br />
        ⬇<br />
        Virtual DOM ➔ Sadece Değişenleri Güncelle ➔ Yüksek Performans
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="html">
{`<div id="root"></div>
<!-- React tüm arayüzü bu div'in içine inşa eder -->`}
      </CodeBlock>
    ),
    codeExplanation: "React uygulamaları genellikle tek bir boş HTML etiketi (genelde #root) içine sanal olarak yerleşir.",
    demo: <ReactIntroDemo />,
    mistakeWrong: "Tüm HTML sayfasını her veride yenilemek (Geleneksel)",
    mistakeCorrect: "Sadece değişen veri kısmını (Component) yenilemek (React)",
    summary: [
      "React bir framework değil, UI kütüphanesidir.",
      "Virtual DOM ile yüksek hız sağlar.",
      "SPA (Single Page Application) mimarisini destekler."
    ],
    challenge: "Görev: 'Neden React Kullanmalıyım?' sorusuna bir cümle ile cevap verin."
  },
  {
    id: 'jsx-tsx',
    title: <span>2. <span className="text-gradient">JSX & TSX</span> Nedir?</span>,
    menuTitle: "2. JSX & TSX Nedir?",
    shortDesc: "JavaScript veya TypeScript dosyasının içine doğrudan HTML benzeri kod yazmamızı sağlayan sözdizimi genişletmesidir.",
    useCases: [
      "JavaScript mantığı ile UI'ı aynı yerde tutmak",
      "TypeScript ile tip güvenliği sağlamak (TSX)",
      "Dinamik veri gösterimi"
    ],
    logicSchema: (
      <div>
        React Bileşeni (JS/TS)<br />
        ⬇<br />
        return ( {"<h1>"}Merhaba{"</h1>"} ) ➔ JSX<br />
        ⬇<br />
        Tarayıcının Anladığı HTML
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`const name: string = "React";
return <h1>Merhaba {name}</h1>;`}
      </CodeBlock>
    ),
    codeExplanation: "Kıvrımlı parantezler {} içine her türlü JavaScript kodu yazılabilir. 'name' değişkeni HTML içine doğrudan gömüldü.",
    demo: null,
    mistakeWrong: `return (
  <h1>Başlık</h1>
  <p>Paragraf</p>
); // Hata! İki element yan yana dönemez`,
    mistakeCorrect: `return (
  <>
    <h1>Başlık</h1>
    <p>Paragraf</p>
  </>
); // Fragment ile sarılır`,
    summary: [
      "JSX, HTML değildir. JS'e dönüştürülür.",
      "Tüm JSX çıktıları tek bir kapsayıcı (parent) içinde olmalıdır.",
      "TSX kullanımı kod yazarken hataları yakalar."
    ],
    challenge: "Görev: Adınızı bir değişken olarak tanımlayıp JSX içinde <h2> etiketine yazdırın."
  },
  {
    id: 'components',
    title: <span>3. <span className="text-gradient">Component</span> Mantığı</span>,
    menuTitle: "3. Component Mantığı",
    shortDesc: "Arayüzü bağımsız, yeniden kullanılabilir ve yalıtılmış küçük parçalara (bileşenlere) bölme sistemidir.",
    useCases: [
      "Navbar ve Footer gibi tekrar eden alanlar",
      "Ürün Kartları",
      "Modallar ve Popuplar",
      "Karmaşık sayfaları küçültmek"
    ],
    logicSchema: (
      <div>
        Header Bileşeni<br/>
        + Ana İçerik Bileşeni<br/>
        + Footer Bileşeni<br/>
        = Tam Bir Sayfa (App.tsx)
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`// Header.tsx
export default function Header() {
  return <nav>Menü</nav>;
}

// App.tsx
import Header from './Header';
return <Header />;`}
      </CodeBlock>
    ),
    codeExplanation: "Bileşenler baş harfi BÜYÜK olan fonksiyonlardır. Export edilip başka sayfalarda etiket gibi (<Header />) kullanılırlar.",
    demo: null,
    mistakeWrong: `function header() { // Küçük harfle başlar
  return <nav>Menü</nav>;
}`,
    mistakeCorrect: `function Header() { // Büyük harfle başlar
  return <nav>Menü</nav>;
}`,
    summary: [
      "Bileşenler her zaman büyük harfle başlamalıdır.",
      "Tekrar eden kodları önler (DRY prensibi).",
      "Export/Import mantığı ile projeye bağlanırlar."
    ],
    challenge: "Görev: 'Button' adında bir bileşen oluşturun ve sayfanın iki farklı yerinde çağırın."
  },
  {
    id: 'props',
    title: <span>4. <span className="text-gradient">Props</span> Kullanımı</span>,
    menuTitle: "4. Props Kullanımı",
    shortDesc: "Parent (üst) bileşenden Child (alt) bileşene veri aktarmak için kullanılan, salt okunur özelliklerdir.",
    useCases: [
      "Kartlara dinamik başlık ve resim gönderme",
      "Butonlara farklı renk/boyut özelliği verme",
      "Listelerde her elemana farklı veri basma"
    ],
    logicSchema: (
      <div>
        Parent Component (Veri Sahibi)<br/>
        ⬇ <i>props.title = "Merhaba"</i> ⬇<br/>
        Child Component (Veriyi Gösteren)
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`interface ButtonProps {
  text: string;
  color?: string; // İsteğe bağlı
}

function Button({ text, color }: ButtonProps) {
  return <button style={{ background: color }}>{text}</button>;
}`}
      </CodeBlock>
    ),
    codeExplanation: "TypeScript'te props kullanırken Interface tanımlanır. Parametre olarak destructing ({ text }) yöntemiyle alınır.",
    demo: <PropsDemo />,
    mistakeWrong: `function Card(props) {
  props.title = "Yeni Başlık"; // Props değiştirilemez!
}`,
    mistakeCorrect: `function Card({ title }: { title: string }) {
  // Props sadece okunabilir (Read-only)
  return <h1>{title}</h1>;
}`,
    summary: [
      "Props yukarıdan aşağıya (Parent -> Child) akar.",
      "Child bileşen kendine gelen props değerini DEĞİŞTİREMEZ.",
      "TypeScript ile props tiplerini belirtmek güvenliği artırır."
    ],
    challenge: "Görev: Bir UserCard bileşeni yapın ve dışarıdan 'name' ve 'age' props'larını gönderin."
  },
  {
    id: 'state',
    title: <span>5. <span className="text-gradient">State</span> & useState</span>,
    menuTitle: "5. State & useState",
    shortDesc: "Zamanla değişebilen ve güncellendiğinde bileşenin yeniden render edilmesini sağlayan hafızadır.",
    useCases: [
      "Kullanıcı giriş kontrolü (login/logout)",
      "Form inputlarındaki canlı yazılar",
      "Açılır-kapanır menüler (Toggle)",
      "Sayaç ve sepet işlemleri"
    ],
    logicSchema: (
      <div>
        State Değişir (setCount)<br/>
        ⬇<br/>
        React, Bileşeni Yeniden Yükler (Re-render)<br/>
        ⬇<br/>
        Yeni Değer Ekrana Basılır
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`import { useState } from 'react';

const [count, setCount] = useState(0);

// Kullanım:
<button onClick={() => setCount(count + 1)}>
  Tıklama Sayısı: {count}
</button>`}
      </CodeBlock>
    ),
    codeExplanation: "useState iki elemanlı bir dizi döner: count (mevcut değer) ve setCount (güncelleyici fonksiyon). 0 ise başlangıç değeridir.",
    demo: <InteractiveCounter />,
    mistakeWrong: `let count = 0;
count = count + 1; // Değişir ama ekrana yansımaz!`,
    mistakeCorrect: `const [count, setCount] = useState(0);
setCount(count + 1); // State değişir ve ekran güncellenir!`,
    summary: [
      "State, bileşenin özel belleğidir.",
      "Asla doğrudan değiştirilemez, setter fonksiyonu (Örn: setCount) kullanılmalıdır.",
      "State her değiştiğinde bileşen yeniden render olur."
    ],
    challenge: "Görev: Başlangıç değeri 'Açık' olan bir state oluşturun ve butona basınca 'Kapalı' yapın."
  },
  {
    id: 'events',
    title: <span>6. <span className="text-gradient">Event</span> Handling</span>,
    menuTitle: "6. Event Handling",
    shortDesc: "Kullanıcının yaptığı eylemleri (tıklama, yazma, fare hareketleri) yakalama sistemidir.",
    useCases: [
      "Butona tıklandığında popup açma (onClick)",
      "Inputa yazı yazıldığında arama yapma (onChange)",
      "Fare üzerine geldiğinde renk değiştirme (onMouseEnter)"
    ],
    logicSchema: (
      <div>
        Kullanıcı Tıklar (Click Event)<br/>
        ⬇<br/>
        onClick Fonksiyonu Tetiklenir<br/>
        ⬇<br/>
        State Güncellenir / İşlem Yapılır
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`function handleClick() {
  alert("Butona tıklandı!");
}

return <button onClick={handleClick}>Tıkla</button>;`}
      </CodeBlock>
    ),
    codeExplanation: "Fonksiyonu çağırırken () KULLANILMAZ. Eğer parametre gönderilecekse ok fonksiyonu () => handleClick(id) şeklinde yazılır.",
    demo: <EventDemo />,
    mistakeWrong: `<button onClick={handleClick()}> <!-- Hatalı: Render anında çalışır -->`,
    mistakeCorrect: `<button onClick={handleClick}> <!-- Doğru: Tıklanınca çalışır -->`,
    summary: [
      "Olaylar camelCase isimlendirilir (onClick, onChange).",
      "Olaylara bir fonksiyonun referansı verilir, direkt çağrılmaz.",
      "Input değişimlerinde genellikle event.target.value okunur."
    ],
    challenge: "Görev: Üzerine gelindiğinde (onMouseEnter) konsola 'Fare Üstümde' yazdıran bir div oluşturun."
  },
  {
    id: 'conditional',
    title: <span>7. <span className="text-gradient">Conditional</span> Rendering</span>,
    menuTitle: "7. Conditional Rendering",
    shortDesc: "Belirli bir koşula bağlı olarak (if/else mantığı) farklı bileşenleri veya HTML parçalarını ekrana basmaktır.",
    useCases: [
      "Kullanıcı giriş yaptıysa profilini, yapmadıysa giriş formunu gösterme",
      "Sepet boşsa 'Sepetiniz Boş' uyarısı gösterme",
      "Yükleniyor (Loading) ekranları"
    ],
    logicSchema: (
      <div>
        isLoggedIn === true<br/>
        &nbsp;&nbsp;➔ Hoşgeldin Kullanıcı!<br/>
        isLoggedIn === false<br/>
        &nbsp;&nbsp;➔ Lütfen Giriş Yapın
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`{isLoggedIn ? (
  <Profile />
) : (
  <LoginBox />
)}

{isLoading && <p>Yükleniyor...</p>}`}
      </CodeBlock>
    ),
    codeExplanation: "Ternary operatörü (şart ? doğru : yanlış) if/else yerine kullanılır. '&&' ise sadece şart doğruysa çalışır, else durumu yoktur.",
    demo: <ConditionalDemo />,
    mistakeWrong: `if (isLoggedIn) {
  return <p>Hoşgeldin</p>
} // JSX içinde if bloğu doğrudan kullanılamaz!`,
    mistakeCorrect: `{isLoggedIn ? <p>Hoşgeldin</p> : null}`,
    summary: [
      "JSX içerisinde if/else kullanılamaz, Ternary (? :) kullanılır.",
      "Sadece 'if' durumları için && (mantıksal VE) operatörü tercih edilir.",
      "Bileşen null dönerse ekranda hiçbir şey görünmez."
    ],
    challenge: "Görev: 'isAdmin' adında bir state oluşturun ve true ise 'Yönetici Paneli' butonunu ekranda gösterin."
  },
  {
    id: 'list',
    title: <span>8. <span className="text-gradient">Listeleme</span> ve Key</span>,
    menuTitle: "8. Listeleme ve Key",
    shortDesc: "Dizi (Array) şeklindeki verileri döngüye sokarak dinamik bir şekilde ekrana yazdırma işlemidir.",
    useCases: [
      "Kullanıcı listeleri tablosu oluşturma",
      "E-ticaret sitesinde ürünleri listeleme",
      "Gelen mesaj kutusunu döngüyle basma"
    ],
    logicSchema: (
      <div>
        Array: [Kedi, Köpek, Kuş]<br/>
        ⬇ .map() Döngüsü<br/>
        {"<li>"}Kedi{"</li>"} | {"<li>"}Köpek{"</li>"} | {"<li>"}Kuş{"</li>"}
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`const users = [{ id: 1, name: "Ali" }, { id: 2, name: "Ayşe" }];

return (
  <ul>
    {users.map((user) => (
      <li key={user.id}>{user.name}</li>
    ))}
  </ul>
);`}
      </CodeBlock>
    ),
    codeExplanation: "Her dizi elemanı render edilirken en dıştaki HTML etiketine eşsiz bir 'key' prop'u verilmesi ZORUNLUDUR.",
    demo: <ListDemo />,
    mistakeWrong: `<ul>
  {users.map(user => <li>{user.name}</li>)} <!-- Key eksik! -->
</ul>`,
    mistakeCorrect: `<ul>
  {users.map(user => <li key={user.id}>{user.name}</li>)} <!-- Doğru -->
</ul>`,
    summary: [
      "Döngüler için Array.prototype.map() kullanılır.",
      "Key prop'u React'in performansı için kritiktir.",
      "Key olarak mümkünse veritabanı ID'si kullanılmalıdır, index kullanılmamalıdır."
    ],
    challenge: "Görev: 3 elemanlı bir meyve dizisi oluşturun ve map ile alt alta yazdırın."
  },
  {
    id: 'effect',
    title: <span>9. <span className="text-gradient">useEffect</span> Hook</span>,
    menuTitle: "9. useEffect Hook",
    shortDesc: "Bileşenin dış dünyayla iletişim kurmasını (API istekleri, abonelikler, zamanlayıcılar) sağlayan hook'tur.",
    useCases: [
      "Sayfa açıldığında API'den veri çekme (fetch/axios)",
      "Sayaç veya Zamanlayıcı (setInterval) çalıştırma",
      "DOM üzerinde doğrudan manuel işlemler yapma"
    ],
    logicSchema: (
      <div>
        Bileşen Render Edilir<br/>
        ⬇<br/>
        useEffect İçindeki Kod Çalışır<br/>
        ⬇<br/>
        Bağımlılık (Dependency) Değişirse Tekrar Çalışır
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`useEffect(() => {
  console.log("Sayfa Açıldı! Veriler Yükleniyor...");

  return () => {
    console.log("Sayfa Kapatıldı! (Cleanup)");
  };
}, []); // Boş dizi: Sadece ilk açılışta çalışır`}
      </CodeBlock>
    ),
    codeExplanation: "useEffect iki argüman alır: Bir fonksiyon ve bir bağımlılık dizisi []. Dizi boşsa sadece 1 kere çalışır.",
    demo: <EffectDemo />,
    mistakeWrong: `useEffect(() => {
  setCount(count + 1);
}); // Dependency array yok: Sonsuz döngü! (Crash)`,
    mistakeCorrect: `useEffect(() => {
  setCount(c => c + 1);
}, []); // Dependency eklendi: Güvenli`,
    summary: [
      "Yan etkiler (Side Effects) için kullanılır.",
      "Bağımlılık dizisi [] verilmezse her render'da çalışır.",
      "Return edilen fonksiyon, bileşen silinirken (Cleanup) çalışır."
    ],
    challenge: "Görev: useEffect kullanarak sayfa açıldığında tarayıcı sekme başlığını (document.title) 'Hoşgeldiniz' yapın."
  },
  {
    id: 'forms',
    title: <span>10. <span className="text-gradient">Form</span> Kullanımı</span>,
    menuTitle: "10. Form Kullanımı",
    shortDesc: "Kullanıcıdan güvenli ve kontrollü bir şekilde veri almak için form state'inin React tarafından yönetilmesidir.",
    useCases: [
      "Kayıt ol / Giriş yap formları",
      "Arama çubukları (Search bar)",
      "Gerçek zamanlı form doğrulama (Validation)"
    ],
    logicSchema: (
      <div>
        Input'a Yazı Yazılır<br/>
        ⬇<br/>
        onChange Tetiklenir & State Güncellenir<br/>
        ⬇<br/>
        Input'un Değeri State'den (value) Alınır (Controlled Input)
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`const [text, setText] = useState("");

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault(); // Sayfa yenilenmesini durdurur
  console.log("Gönderilen:", text);
};

return (
  <form onSubmit={handleSubmit}>
    <input value={text} onChange={e => setText(e.target.value)} />
  </form>
);`}
      </CodeBlock>
    ),
    codeExplanation: "Kontrollü bileşenlerde input'un 'value' değeri state'e, 'onChange' olayı ise setter fonksiyona bağlanır.",
    demo: <FormDemo />,
    mistakeWrong: `<form onSubmit={submitForm}>
  <input />
</form> <!-- Gönderildiğinde sayfa F5 atar ve yenilenir -->`,
    mistakeCorrect: `const submitForm = (e) => {
  e.preventDefault(); // Sayfa yenilenmesini engeller!
}`,
    summary: [
      "Form gönderimleri onSubmit eventi ile yakalanır.",
      "e.preventDefault() kullanmak mecburidir.",
      "Inputlar state ile bağlanarak (Controlled) yönetilmelidir."
    ],
    challenge: "Görev: Sadece şifre alanını içeren bir form yapın ve uzunluğu 6'dan kısaysa ekrana kırmızı bir uyarı basın."
  },
  {
    id: 'typescript',
    title: <span>11. <span className="text-gradient">TypeScript</span> Temelleri (TSX)</span>,
    menuTitle: "11. TypeScript Temelleri",
    shortDesc: "Kodda oluşabilecek hataları program çalışmadan önce bulmamızı sağlayan statik tip kontrol sistemidir.",
    useCases: [
      "Props'lara yanlış veri tipinin gönderilmesini engellemek",
      "API'den gelen verilerin şeklini (şemasını) belirlemek",
      "Oto-tamamlama (Intellisense) ile kod yazımını hızlandırmak"
    ],
    logicSchema: (
      <div>
        Tip Belirlenir (Interface User)<br/>
        ⬇<br/>
        Değişkene Tip Atanır (const data: User)<br/>
        ⬇<br/>
        Hata Varsa Derleme Aşamasında Yakalanır
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`interface User {
  id: number;
  name: string;
  role: "admin" | "user"; // Sadece iki değer alabilir
}

const user: User = {
  id: 1,
  name: "Ahmet",
  role: "admin" 
};`}
      </CodeBlock>
    ),
    codeExplanation: "Interface, bir objenin hangi alanlara ve bu alanların hangi tiplere sahip olması gerektiğini belirten sözleşmedir.",
    demo: null,
    mistakeWrong: `const [user, setUser] = useState(null);
// TS Error: Object is possibly 'null'.`,
    mistakeCorrect: `const [user, setUser] = useState<User | null>(null);
// Doğru: user ya User tipindedir ya da null'dır.`,
    summary: [
      "Projenin güvenliğini ve okunabilirliğini ciddi oranda artırır.",
      "Genellikle Component Props'ları ve State'ler için tipler tanımlanır.",
      "useState<string>(\"\") şeklinde Generic tipler kullanılır."
    ],
    challenge: "Görev: 'Product' adında bir interface oluşturun (id, isim, fiyat) ve bu tipte bir değişken tanımlayın."
  },
  {
    id: 'lifecycle',
    title: <span>12. Component <span className="text-gradient">Yaşam Döngüsü</span></span>,
    menuTitle: "12. Component Yaşam Döngüsü",
    shortDesc: "Bir React bileşeninin yaratılmasından (doğum) yok edilmesine (ölüm) kadar geçen süreçtir.",
    useCases: [
      "Bileşen ekrana ilk geldiğinde animasyon başlatmak",
      "Bileşen ekrandan kaldırıldığında soket (WebSocket) bağlantısını kesmek"
    ],
    logicSchema: (
      <div>
        1. MOUNT (Bileşen Yaratıldı)<br/>
        ⬇<br/>
        2. UPDATE (State Değişti, Render)<br/>
        ⬇<br/>
        3. UNMOUNT (Bileşen Silindi)
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`useEffect(() => {
  // 1. MOUNT: Component oluşturuldu
  console.log("Component eklendi");

  return () => {
    // 3. UNMOUNT: Component silinmeden hemen önce
    console.log("Component silindi");
  };
}, []); // 2. UPDATE: Buradaki diziye yazılan state değişirse çalışır`}
      </CodeBlock>
    ),
    codeExplanation: "Fonksiyonel bileşenlerde yaşam döngüsü metodları (componentDidMount vb.) yerine tek bir useEffect hook'u ile 3 aşama da yönetilir.",
    demo: null,
    mistakeWrong: "Veri çekme işlemini bileşenin gövdesine yazmak (Her render'da tekrar API isteği atar).",
    mistakeCorrect: "Veri çekme işlemini useEffect(()=>{}, []) içerisine yazmak (Sadece ilk yüklemede 1 kez atar).",
    summary: [
      "Yaşam döngüsü 3 temel aşamadan oluşur: Mount, Update, Unmount.",
      "Hooks mimarisinde hepsi useEffect ile kontrol edilir.",
      "Memory leak (bellek sızıntısı) önlemek için Unmount anında interval ve event listener'lar temizlenmelidir."
    ],
    challenge: "Görev: Component Mount edildiğinde konsola 'Merhaba', Unmount edildiğinde 'Hoşçakal' yazdıran bir useEffect yazın."
  },
  {
    id: 'structure',
    title: <span>13. React <span className="text-gradient">Proje Yapısı</span></span>,
    menuTitle: "13. React Proje Yapısı",
    shortDesc: "Büyük çaplı projelerde kodların düzenli tutulması ve dosyaların kategorize edilmesi işlemidir.",
    useCases: [
      "Ekip çalışmalarında kod bulmayı kolaylaştırmak",
      "Aynı kodları tekrar tekrar yazmayı önlemek",
      "Proje büyüdüğünde karmaşayı engellemek"
    ],
    logicSchema: (
      <div>
        /src<br/>
        ├── /components (Tekrar kullanılabilir UI parçaları)<br/>
        ├── /pages      (Uygulamanın ana sayfaları)<br/>
        ├── /hooks      (Özel Hook fonksiyonları)<br/>
        └── /utils      (Yardımcı fonksiyonlar)
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`// Kötü Yapı
src/
  Header.tsx
  App.tsx
  utils.ts
  Home.tsx
  button.tsx

// İyi Yapı
src/
  components/
    Header/
      Header.tsx
      Header.module.css
    Button/
      Button.tsx`}
      </CodeBlock>
    ),
    codeExplanation: "Bileşenler genellikle kendi klasörleri içinde stilleri ile birlikte tutulur.",
    demo: null,
    mistakeWrong: "Tüm kodları tek bir App.tsx içerisine yazmak.",
    mistakeCorrect: "Mantıksal parçaları /components altına taşıyıp App.tsx içinde sadece onları çağırmak.",
    summary: [
      "Temiz bir klasör yapısı, projenin kalitesini gösterir.",
      "Her bileşenin CSS modülü kendi klasöründe olmalıdır.",
      "Genel amaçlı yardımcılar (tarih formatlama vb.) /utils altında tutulur."
    ],
    challenge: "Görev: Mevcut projelerinizde 'components' klasörü altına 'Button' adında yeni bir klasör yapısı kurun."
  },
  {
    id: 'best-practices',
    title: <span>14. React <span className="text-gradient">Best Practices</span></span>,
    menuTitle: "14. React Best Practices",
    shortDesc: "Kodun okunabilirliğini, performansını ve güvenliğini artıran genel kabul görmüş yazım kurallarıdır.",
    useCases: [
      "Temiz Kod (Clean Code) yazmak",
      "Gereksiz render işlemlerini engelleyerek performansı artırmak"
    ],
    logicSchema: (
      <div>
        1. Karmaşık Component ➔ Küçük Parçalara Böl<br/>
        2. Sabit Veriler ➔ Component Dışına Çıkar<br/>
        3. Türetilebilen Veriler ➔ State Yerine Değişken Kullan
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
{`// GEREKSİZ STATE KULLANIMI:
const [firstName, setFirstName] = useState("John");
const [lastName, setLastName] = useState("Doe");
const [fullName, setFullName] = useState(""); // Yanlış!

// DOĞRUSU (Türetilebilir Veri):
const fullName = \`\${firstName} \${lastName}\`;`}
      </CodeBlock>
    ),
    codeExplanation: "Mevcut state'lerden hesaplanabilen değerler için asla yeni bir state oluşturulmamalıdır.",
    demo: (
      <div style={{ textAlign: 'center', padding: '20px', background: 'rgba(39, 201, 63, 0.1)', border: '1px solid rgba(39, 201, 63, 0.3)', borderRadius: '12px' }}>
        <h3 style={{ color: '#7ee787' }}>✨ Clean Code Hayat Kurtarır!</h3>
        <p style={{ marginTop: '10px' }}>Her zaman diğer geliştiricilerin de anlayabileceği, basit kodlar yazın.</p>
      </div>
    ),
    mistakeWrong: "Component içinde çok uzun ve karmaşık fonksiyonlar yazmak.",
    mistakeCorrect: "İş mantıklarını (Business Logic) custom hook'lara veya util fonksiyonlara taşımak.",
    summary: [
      "Bileşen isimleri PascalCase, Fonksiyonlar camelCase olmalıdır.",
      "Gereksiz yere state açmaktan kaçınılmalıdır.",
      "Component başına 200 satır kodu geçmemeye özen gösterilmelidir."
    ],
    challenge: "Görev: Projenizdeki en uzun bileşeni bulup, içindeki bir parçayı ayrı bir bileşen olarak dışarı aktarın."
  },
  {
    id: 'mini-project',
    title: <span>15. Mini <span className="text-gradient">Proje</span> (Todo App)</span>,
    menuTitle: "15. Mini Proje",
    shortDesc: "Şuana kadar öğrendiğimiz Component, Props, State, Event Handling, Listeleme ve useEffect konularının hepsini barındıran tam teşekküllü bir uygulama.",
    useCases: [
      "Görev Ekleme (State & Form)",
      "Görev Silme (State Filter)",
      "Durum Değiştirme (Conditional UI)",
      "Local Storage Kaydı (useEffect)"
    ],
    logicSchema: (
      <div>
        Kullanıcı Yazar ➔ State Güncellenir ➔ Ekle'ye Basar<br/>
        ⬇<br/>
        Todo Dizisine Eklenir ➔ UI Güncellenir<br/>
        ⬇<br/>
        useEffect Tetiklenir ➔ LocalStorage'a Kaydedilir
      </div>
    ),
    codeSnippet: <div />, // Empty for demo
    codeExplanation: "Yukarıdaki konuların tam harmanlanmış halidir.",
    demo: <TodoApp />,
    mistakeWrong: "Yapılan değişiklikleri kaydetmeyip sayfa yenilendiğinde verilerin kaybolması.",
    mistakeCorrect: "useEffect kullanarak her değişiklikte LocalStorage'a senkronize etmek.",
    summary: [
      "Gerçek dünyada uygulamalar tüm bu konuların birleşiminden oluşur.",
      "Uygulama parçalara bölünerek (Input alanı ayrı, liste ayrı) daha temiz yazılabilir."
    ],
    challenge: "Görev: Bu Todo uygulamasındaki kodları inceleyin ve 'Tümünü Sil' adında yeni bir buton eklemeyi deneyin."
  },
  {
    id: 'final-project',
    title: <span>16. Büyük Final <span className="text-gradient">Projesi</span></span>,
    menuTitle: "16. Büyük Final Projesi",
    shortDesc: "Tüm öğrendiğimiz konuları (State, Props, useEffect, Formlar, Listeleme) tek bir gerçek hayat uygulamasında birleştirdiğimiz E-Ticaret ve Sepet sistemi.",
    useCases: [
      "Ürün Listeleme & Filtreleme (State & Form)",
      "Sepete Ekle/Çıkar (Complex State Management)",
      "Lifting State Up (Child'dan Parent'a veri taşıma)",
      "Kalıcı Sepet Verisi (LocalStorage & useEffect)"
    ],
    logicSchema: (
      <div>
        1. LocalStorage'dan sepet verisini oku (useEffect)<br/>
        2. Arama ve kategoriye göre ürünleri filtrele (useMemo)<br/>
        3. Sepete ürün eklendiğinde state'i ve Toplam Fiyatı güncelle<br/>
        4. Sepet her değiştiğinde LocalStorage'a senkronize et
      </div>
    ),
    codeSnippet: (
      <CodeBlock language="tsx">
        {eCommerceAppCode}
      </CodeBlock>
    ),
    codeExplanation: "Aşağıdaki uygulama, gerçek dünyadaki bir E-Ticaret alışveriş sepeti sisteminin React ile nasıl kurulduğunu tam olarak yansıtmaktadır.",
    demo: <ECommerceApp />,
    mistakeWrong: "Tüm kodu tek bir bileşende karmaşıklaştırmak veya state'leri yanlış yöneterek sepetin sayfayı her yenilemede sıfırlanmasına sebep olmak.",
    mistakeCorrect: "Arama kutusu, Ürün Listesi ve Sepet Paneli gibi yapıları mantıksal olarak kurmak ve verileri LocalStorage'da kalıcı hale getirmek.",
    summary: [
      "Gerçek projeler bir yapboz gibidir; küçük parçalar bir araya gelerek bütünü oluşturur.",
      "React'in gücü, veri değiştiğinde (örn: sepete ürün eklendiğinde) saniyesinde arayüzü ve toplam fiyatı güncellemesindedir.",
      "Tebrikler! React temellerini başarıyla attınız ve gerçek bir proje geliştirdiniz. 🚀"
    ],
    challenge: "Görev: Bu projenin kodlarını (ECommerceApp.tsx) inceleyip sepetteki ürünlerin sayısını gösteren küçük bir bildirim (badge) eklemeyi deneyin!"
  }
];
