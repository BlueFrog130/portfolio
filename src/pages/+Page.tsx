import { Layout } from '@/lib/components/Layout';
import { Truck } from '@/lib/scene/Truck';
import { Hero } from './home/Hero';
import { Foothills } from './home/Foothills';
import { Prairie } from './home/Prairie';
import { Dusk } from './home/Dusk';
import { Arrival, City, Falls } from './home/SiouxFalls';

/** A drive across South Dakota, from the Black Hills to Sioux Falls */
export default function Home() {
	return (
		<Layout>
			<Hero />
			<div className="relative">
				<Foothills />
				<Prairie />
				<Dusk />
				<Arrival />
				<City />
				<Truck />
			</div>
			<Falls />
		</Layout>
	);
}
