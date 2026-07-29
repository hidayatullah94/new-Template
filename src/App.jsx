import { useContext, useState } from "react";
import {
  ButtonBack,
  Buttons,
  Errors,
  Headers,
  Links,
  Loading,
  MobileSide,
  Navbars,
  NotFounds,
  SideBars,
  SideHeader,
  Tabs,
} from "./component/mayor";
import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import { TogleConsum } from "./context/GlobalContext";
import { DashBoard } from "./pages/dashboard";
import { Signin } from "./pages/landing";

function App() {
  const [togle] = useContext(TogleConsum);
  const [isSide, setIsSide] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50">
      {isSide ? (
        <>
          <div className="w-full ">
            <Toaster position="top-right" reverseOrder={false} />
            <MobileSide />
            {/* Static sidebar for desktop */}
            <SideBars />
            <div className={togle ? "lg:pl-14" : "lg:pl-72"}>
              <SideHeader />
              <main className="sm:py-8 py-4">
                <div className="px-3 sm:px-4 lg:px-6">
                  <Routes>
                    <Route path="" element={<DashBoard />} />
                    {/* <Route path="master" element={<Master />}>
                        <Route path="" element={<Divisi />} />
                      </Route> */}
                  </Routes>
                </div>
              </main>
            </div>
          </div>
        </>
      ) : (
        <>
          <Headers />
          <main className="-mt-24 pb-8">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-7xl lg:px-8">
              <h1 className="sr-only">Page title</h1>
              {/* Main 3 column grid */}
              <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3 lg:gap-8">
                {/* Left column */}
                <div className="grid grid-cols-1 gap-4 lg:col-span-2">
                  <section aria-labelledby="section-1-title">
                    <h2 id="section-1-title" className="sr-only">
                      Section title
                    </h2>
                    <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                      <div className="p-6">
                        <p>
                          Lorem ipsum dolor sit amet consectetur adipisicing
                          elit. Placeat fugit molestias velit unde in, inventore
                          alias repellendus dolorem! Deleniti quisquam possimus
                          ut ab, ad omnis sed culpa saepe esse distinctio est
                          commodi quo asperiores eos? Unde soluta asperiores
                          quidem quam, laudantium et neque, nemo molestiae culpa
                          voluptatum nesciunt eius animi tempora ullam!
                          Similique autem asperiores earum quam, voluptates ex
                          adipisci commodi hic, sequi in molestias mollitia,
                          beatae reiciendis cupiditate explicabo quisquam
                          dolorum et eaque incidunt ipsum sit nulla molestiae!
                          Iusto odio veniam temporibus repudiandae incidunt
                          reiciendis atque, ipsum debitis inventore iste,
                          tenetur ab velit cupiditate vel autem odit unde
                          impedit repellat labore voluptatibus quisquam, amet
                          ullam molestiae! Ea saepe id cum similique totam ex
                          sequi dicta earum doloribus fuga. Atque ea sit fuga,
                          veritatis velit repudiandae quasi saepe inventore sint
                          vel itaque animi impedit voluptate aspernatur
                          doloremque eos! Accusamus minima corrupti commodi
                          cumque aliquam optio dolorem culpa provident
                          recusandae, alias temporibus, nihil asperiores. Velit
                          pariatur labore deserunt, exercitationem quibusdam
                          ullam mollitia soluta sit? Reiciendis inventore fugiat
                          aperiam distinctio quibusdam, itaque sed magnam! Iste
                          nesciunt impedit, velit eaque quibusdam molestias.
                          Quidem eius, incidunt ipsam eum animi ducimus ad cum
                          atque asperiores, corrupti in suscipit, odio odit enim
                          porro dolor consequatur nobis! Eos qui earum
                          architecto nulla quis expedita nemo praesentium, amet,
                          quaerat numquam alias, velit tempora obcaecati
                          doloribus? Sunt, eius soluta? Accusantium impedit
                          ratione dolores enim saepe omnis iste perspiciatis
                          porro illo, minus ea nam in vero. Eos velit, est
                          corporis quidem tempore accusantium suscipit mollitia
                          adipisci libero alias qui inventore incidunt doloribus
                          veritatis ipsum explicabo facere optio eaque neque!
                          Molestias ex incidunt beatae veniam aperiam, quod non
                          dignissimos iusto perspiciatis laudantium itaque esse.
                          Vel, quasi eaque! Dolorem aliquam quas, quo sint et
                          rem deleniti exercitationem accusamus sit illum
                          aliquid quisquam temporibus quod perferendis neque,
                          asperiores fugit minus itaque iure mollitia
                          praesentium. Repudiandae mollitia eum architecto
                          blanditiis molestias nulla dignissimos laborum
                          recusandae sunt. Quia dolore voluptatum esse soluta
                          earum minus dolores distinctio rerum sed labore iure
                          nulla blanditiis laudantium architecto quod excepturi,
                          exercitationem quam cupiditate dicta. At, laborum ut
                          ipsum commodi excepturi sunt ratione. Quibusdam nemo
                          minima nobis? Deserunt, eum cumque. Consequatur
                          voluptates deserunt rem consequuntur optio. Voluptate
                          exercitationem maiores dolor quam iusto, blanditiis
                          necessitatibus, in mollitia repudiandae quod illum
                          officia, minus vel numquam sunt perspiciatis ad. Hic
                          rerum minima iusto quis voluptatibus voluptas
                          aspernatur, earum ipsum ipsam, nulla quos minus autem
                          at consectetur, architecto placeat repudiandae quasi
                          velit dignissimos consequuntur facilis harum!
                          Excepturi eum at facere, ad, unde sunt, atque maiores
                          quibusdam ut quasi quis porro quia assumenda labore
                          provident aliquid officia perferendis officiis ratione
                          quod? Consequuntur voluptate veritatis suscipit minus,
                          iste maxime porro cumque? Dolorem, ea modi distinctio
                          nesciunt consectetur labore cum quod, consequuntur
                          officia unde ex expedita, esse tempore ipsam explicabo
                          placeat iste voluptas neque. Voluptas, architecto
                          incidunt neque recusandae impedit dicta ab amet, unde
                          quae eligendi mollitia accusantium. Impedit expedita
                          deleniti nesciunt ab quod ratione, velit commodi
                          obcaecati et culpa! Suscipit repellat itaque
                          laudantium aspernatur beatae in error sit enim alias.
                          Distinctio perferendis voluptatibus in autem ipsa!
                        </p>
                      </div>
                    </div>
                  </section>
                </div>

                {/* Right column */}
                <div className="grid grid-cols-1 gap-4">
                  <section aria-labelledby="section-2-title">
                    <h2 id="section-2-title" className="sr-only">
                      Section title
                    </h2>
                    <div className="overflow-hidden rounded-lg bg-white shadow-sm">
                      <div className="p-6">
                        <p>
                          Lorem, ipsum dolor sit amet consectetur adipisicing
                          elit. Atque enim natus libero facere, ipsa quidem
                          soluta exercitationem, porro molestiae aspernatur,
                          maxime consequatur. Repellendus, assumenda libero!
                        </p>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </main>
        </>
      )}
    </div>
  );
}

export default App;
