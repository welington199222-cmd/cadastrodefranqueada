'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import PaymentForm from '@/components/payment-form';
import { Clock, Lock, ShieldCheck, CheckCircle, Award } from 'lucide-react';

const CountdownTimer = () => {
  const [time, setTime] = useState({ hours: 0, minutes: 14, seconds: 24 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prevTime => {
        if (prevTime.seconds > 0) {
          return { ...prevTime, seconds: prevTime.seconds - 1 };
        }
        if (prevTime.minutes > 0) {
          return { ...prevTime, minutes: prevTime.minutes - 1, seconds: 59 };
        }
        if (prevTime.hours > 0) {
          return { hours: prevTime.hours - 1, minutes: 59, seconds: 59 };
        }
        return prevTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <span className="flex items-center justify-center gap-1">
      <Clock className="h-5 w-5" />
      <span className="font-semibold">{String(time.hours).padStart(2, '0')}h {String(time.minutes).padStart(2, '0')}m {String(time.seconds).padStart(2, '0')}s</span>
    </span>
  );
};

const OrderSummary = ({ paymentAmount }: { paymentAmount: number }) => (
    <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
        <div className="flex items-center gap-4">
            <Image 
                src="https://cadastro.franqueada.shop/wp-content/uploads/2025/07/cropped-BONUS-SUPORTE-MENOR-1.webp" 
                alt="Taxa De Cadastro Franqueada" 
                width={80} 
                height={80} 
                className="rounded-md border-2 border-gray-200"
            />
            <div className="flex-1">
                <p className="font-montserrat font-bold text-lg">Taxa De Cadastro Franqueada</p>
                <p className="text-sm text-gray-600 mt-1">Faça seu cadastro para ter acesso aos contatos para pedidos.</p>
                <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-md text-red-500 line-through">De R$37,00</span>
                    <span className="text-xl font-bold text-green-600">Por R${paymentAmount.toFixed(2).replace('.',',')}</span>
                </div>
            </div>
        </div>
    </div>
);


export default function Home() {
  const videoId = "gREi57ARo1k";
  const [acceptOffer, setAcceptOffer] = useState(false);
  const [acceptOffer2, setAcceptOffer2] = useState(false);

  const baseAmount = 10.00;
  const offerAmount = 4.90;
  
  const calculateTotal = () => {
      let total = baseAmount;
      if (acceptOffer) {
          total += offerAmount;
      }
      if (acceptOffer2) {
          total += offerAmount;
      }
      return total;
  }

  const paymentAmount = calculateTotal();


  return (
    <div className="bg-slate-100 text-gray-800">
      <header className="bg-red-600 text-white text-center p-3">
        <div className="flex flex-col items-center justify-center">
          <h1 className="font-bold text-lg">Oferta por Tempo Limitado</h1>
          <CountdownTimer />
        </div>
      </header>

      <main className="bg-white max-w-2xl mx-auto shadow-lg">
        <div className="p-4">
          <div className="aspect-video rounded-lg overflow-hidden">
            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/${videoId}?si=1L8WJDP-fu1qSunr`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        <div className="px-4">
            <Image 
                src="https://cadastro.franqueada.shop/wp-content/uploads/2025/07/chechout-anne-18.webp"
                alt="Banner"
                width={768}
                height={100}
                className="w-full rounded-lg"
            />
        </div>
        
        <div className="p-4">
          <OrderSummary paymentAmount={baseAmount} />
        </div>
        
        <div className="p-4">
          <PaymentForm 
            paymentAmount={paymentAmount}
            acceptOffer={acceptOffer}
            setAcceptOffer={setAcceptOffer}
            acceptOffer2={acceptOffer2}
            setAcceptOffer2={setAcceptOffer2}
            baseAmount={baseAmount}
            offerAmount={offerAmount}
          />
        </div>

        <div className="px-4 mt-4">
            <Image 
                src="https://cadastro.franqueada.shop/wp-content/uploads/2025/07/Roda-pe.png"
                alt="Depoimentos"
                width={768}
                height={400}
                className="w-full rounded-lg"
            />
        </div>
        <div className="px-4 mt-4">
            <Image 
                src="https://cadastro.franqueada.shop/wp-content/uploads/2025/07/arquivo.webp"
                alt="Arquivo seguro"
                width={768}
                height={150}
                className="w-full rounded-lg"
            />
        </div>

        <section className="p-4">
          <div className="text-center p-6 rounded-lg bg-white shadow-md border border-gray-200">
              <Image 
                  src="https://roupasbaratas.online/wp-content/uploads/2025/02/garantia-7-dias-pb.png"
                  alt="Garantia de 7 dias"
                  width={250}
                  height={250}
                  className="mx-auto"
              />
              <h2 className="font-bold text-2xl mt-4">Garantia de 7 Dias</h2>
              <p className="text-gray-600 mt-2 max-w-md mx-auto">Você terá 7 dias para testar. Se nesse período você acreditar que o conteúdo não é para você, não tem problema, eu devolvo 100% do seu dinheiro.</p>
          </div>
        </section>
        
        <section className="p-4">
          <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
            <div className="flex items-start gap-4">
              <ShieldCheck className="h-8 w-8 text-gray-600 shrink-0" />
              <div>
                <h3 className="font-bold">Dados protegidos</h3>
                <p className="text-sm text-gray-600">Os seus dados são confidenciais e seguros.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Lock className="h-8 w-8 text-gray-600 shrink-0" />
              <div>
                <h3 className="font-bold">Pagamento 100% Seguro</h3>
                <p className="text-sm text-gray-600">As informações desta compra são criptografadas.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle className="h-8 w-8 text-gray-600 shrink-0" />
              <div>
                <h3 className="font-bold">Conteúdo Aprovado</h3>
                <p className="text-sm text-gray-600">100% revisado e aprovado por profissionais.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Award className="h-8 w-8 text-gray-600 shrink-0" />
              <div>
                <h3 className="font-bold">Garantia de 7 dias</h3>
                <p className="text-sm text-gray-600">Você está protegido por uma garantia de satisfação.</p>
              </div>
            </div>
          </div>
          <div className="text-center mt-4 text-sm text-gray-600 font-semibold flex justify-center items-center gap-2">
            <ShieldCheck className="h-4 w-4" />
            <span>SITE VERIFICADO</span>
            <span className="text-gray-400">|</span>
            <span>100% SEGURO</span>
          </div>
        </section>

      </main>

      <footer className="bg-slate-100 text-center text-gray-600 text-xs p-6 space-y-3">
          <h3 className="font-bold text-sm">Cadastro De Franqueada</h3>
          <p>Suporte</p>
          <p>Em caso de dúvidas entre em contato</p>
          <p>Email: <a href="mailto:suporte@roupasbaratas.online" className="text-blue-600">suporte@roupasbaratas.online</a></p>
          <p>Ao prosseguir você está concordando com os <a href="#" className="text-blue-600">termos de uso</a>.</p>
          <p className="text-gray-500 pt-4">© 2025 Cadastro De Franqueada. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
