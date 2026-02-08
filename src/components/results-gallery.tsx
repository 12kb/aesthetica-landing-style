const results = [
	{
		before: 'До процедуры',
		after: 'После процедуры',
		procedure: 'Контурная пластика губ',
	},
	{
		before: 'До процедуры',
		after: 'После процедуры',
		procedure: 'Коррекция носогубных складок',
	},
	{
		before: 'До процедуры',
		after: 'После процедуры',
		procedure: 'RF-лифтинг лица',
	},
	{
		before: 'До процедуры',
		after: 'После процедуры',
		procedure: 'Ботулинотерапия',
	},
];

const ResultsGallery = () => {
	return (
		<section className="bg-secondary/30 py-20">
			<div className="container mx-auto px-6">
				<div className="mb-16 text-center">
					<h2 className="section-title">Результаты наших процедур</h2>
					<p className="mx-auto max-w-2xl text-lg text-muted-foreground">
						Посмотрите на реальные результаты наших клиентов и убедитесь в
						эффективности процедур
					</p>
				</div>

				<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
					{results.map((result, index) => (
						<div
							key={index}
							className="hover-lift overflow-hidden rounded-2xl bg-card shadow-soft"
						>
							<div className="relative aspect-square bg-gradient-secondary">
								<div className="absolute inset-0 flex items-center justify-center">
									<div className="text-center">
										<div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-card shadow-soft">
											<span className="text-2xl">👤</span>
										</div>
										<p className="font-medium text-sm">{result.before}</p>
									</div>
								</div>
							</div>
							<div className="p-4">
								<h3 className="mb-2 text-center font-medium">
									{result.procedure}
								</h3>
								<div className="mb-2 h-px w-full bg-gradient-primary"></div>
								<div className="relative aspect-square bg-gradient-secondary">
									<div className="absolute inset-0 flex items-center justify-center">
										<div className="text-center">
											<div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-card shadow-soft">
												<span className="text-2xl">✨</span>
											</div>
											<p className="font-medium text-sm">{result.after}</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default ResultsGallery;
