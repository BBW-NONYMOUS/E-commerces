function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[#d6c6aa] bg-[#fff9ee]/90">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

         <p>(c) {year} Northstar Commerce. All rights reserved.</p>
          <p>Premium quality | Reliable service | Fast delivery</p>
       
      </div>
    </footer>
  );
}

export default Footer;
