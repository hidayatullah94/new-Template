import { Dialog } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import DatePicker from "react-datepicker";

export const DrawerFilter = ({ open, setOpen, fields = [], onApply }) => {
  const initialValue = fields.reduce((acc, item) => {
    acc[item.name] = item.defaultValue || "";
    return acc;
  }, {});

  const [values, setValues] = useState(initialValue);

  const handleChange = (name, value) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setValues(initialValue);
    onApply?.({});
    setOpen(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const filtered = Object.fromEntries(
      Object.entries(values).filter(
        ([_, value]) => value !== "" && value !== null,
      ),
    );

    onApply?.(filtered);
    setOpen(false);
  };

  return (
    <div>
      {" "}
      <Dialog open={open} onClose={setOpen} className="relative z-10">
        <div className="fixed inset-0 bg-black/20" />

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <Dialog.Panel className="pointer-events-auto w-screen max-w-md transform bg-white shadow-xl transition">
                <form onSubmit={handleSubmit} className="flex h-full flex-col">
                  {/* Header */}
                  <div className="border-b px-4 py-4 flex justify-between mt-20 relative">
                    <button
                      className="absolute -top-3 left-0"
                      onClick={() => setOpen(false)}
                    >
                      <XMarkIcon className="w-6 text-rose-600" />
                    </button>
                    <div>
                      <Dialog.Title className="font-semibold">
                        Filter Data
                      </Dialog.Title>
                      <p className="text-sm text-gray-500">
                        Terapkan filter sesuai kebutuhan
                      </p>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex-1 flex-col   m-5 ">
                    {fields.map((field) => (
                      <div
                        key={field.name}
                        className="relative border mb-8 rounded border-sky-400"
                      >
                        {/* LABEL */}
                        <label
                          htmlFor={field.name}
                          className="absolute -top-3 left-2 inline-block rounded-lg bg-white px-1 text-xs text-gray-900 sm:text-sm z-10 "
                        >
                          {field.label}
                        </label>

                        {/* INPUT */}
                        {field.type === "input" && (
                          <input
                            id={field.name}
                            type="text"
                            value={values[field.name] || ""}
                            onChange={(e) =>
                              handleChange(field.name, e.target.value)
                            }
                            placeholder={field.placeholder}
                            className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900
          outline-1 -outline-offset-1 outline-gray-300
          placeholder:text-gray-400
          focus:outline-1 focus:-outline-offset-1 focus:outline-cyan-600
          sm:text-sm/6 placeholder:text-xs "
                          />
                        )}

                        {/* SELECT */}
                        {field.type === "select" && (
                          <select
                            id={field.name}
                            value={values[field.name] || ""}
                            onChange={(e) =>
                              handleChange(field.name, e.target.value)
                            }
                            className="block w-full rounded-md bg-white px-3 py-2 sm:text-base text-gray-900
          outline-1 -outline-offset-1 outline-gray-300
          focus:outline-1 focus:-outline-offset-1 focus:outline-cyan-600
          text-xs"
                          >
                            <option value="">Pilih {field.label}</option>

                            {field.options?.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>
                        )}

                        {/* MONTH / DATEPICKER */}
                        {field.type === "month" && (
                          <DatePicker
                            id={field.name}
                            selected={values[field.name] || null}
                            onChange={(date) => handleChange(field.name, date)}
                            dateFormat="MM/yyyy"
                            showMonthYearPicker
                            placeholderText={field.placeholder}
                            className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900
                   focus:outline-1 focus:-outline-offset-1 focus:outline-cyan-600
          sm:text-sm cursor-pointer "
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="border-t px-4 py-4 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full border px-8 py-1.5"
                    >
                      Reset
                    </button>

                    <button
                      type="submit"
                      className="rounded-full bg-sky-600 px-6 py-1.5 text-white"
                    >
                      Terapkan
                    </button>
                  </div>
                </form>
              </Dialog.Panel>
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
};
