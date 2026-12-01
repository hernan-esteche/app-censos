import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
	return {
		name: "Contraloría Ciudadana de Lambaré - Ciudadanos de Bien",
		short_name: "CCLCB",
		description: "Registro de visitas y relevamiento en Cuenca Lambaré",
		start_url: "/",
		display: "standalone",
		background_color: "#ffffff",
		theme_color: "#0f172a",
		icons: [
			{
				src: "/icon-192x192.png",
				sizes: "192x192",
				type: "image/png",
			},
			{
				src: "/icon-512x512.png",
				sizes: "512x512",
				type: "image/png",
			},
		],
	};
}
