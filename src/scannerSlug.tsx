import { useState } from "react";
import BarcodeScannerComponent from "react-qr-barcode-scanner";
import SouvenirDetail from "./souvenirDetail";

export default function ScannerSlug() {
    const [slug, setSlug] = useState<string | null>(null);

    return (
        <div className="w-full max-w-md">

            {!slug && (
                <div className="w-full max-w-md">
                    <h2 className="text-2xl font-bold text-center mb-4 text-gray-100" >
                        Scan Barcode / QR untuk Souvenir
                    </h2 >

                    <div className="border border-gray-700 rounded-xl overflow-hidden shadow-lg bg-gray-800">
                        <BarcodeScannerComponent
                            width="100%"
                            height={300}
                            onUpdate={(err, result) => {
                                if (result) {
                                    setSlug(result.getText());
                                }
                            }}
                        />
                    </div>

                    <p className="text-center text-gray-400 mt-3">
                        Arahkan kamera ke barcode atau QR…
                    </p>
                </div >
            )
            }

            {
                slug && (
                    <div className="w-full max-w-md">
                        <SouvenirDetail slug={slug} />

                        <button
                            onClick={() => setSlug(null)}
                            className="mt-5 w-full py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-blue-300 font-medium"
                        >
                            🔄 Scan Ulang
                        </button>
                    </div>
                )
            }
        </div >
    )
}
