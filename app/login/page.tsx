import LoginForm from "./_components/login-form";

const LoginPage = () => {
  return (
    <main className="p-5 max-w-[500px] space-y-5 mx-auto mt-50">
      <h1 className="text-2xl font-semibold">Faça Login</h1>
      <LoginForm />
    </main>
  );
};

export default LoginPage;
