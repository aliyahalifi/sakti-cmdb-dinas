const Index = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">CMDB – Sistem Manajemen Aset</h1>
        <p className="text-xl text-muted-foreground mb-6">
          Selamat datang di Configuration Management Database
        </p>
        <a 
          href="/cmdb-dinas"
          className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
        >
          Masuk ke CMDB Pengelola Dinas
        </a>
      </div>
    </div>
  );
};

export default Index;
