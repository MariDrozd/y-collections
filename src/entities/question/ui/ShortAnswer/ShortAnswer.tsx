import DOMPurify from 'dompurify';

export const ShortAnswer = ({ html }: { html: string }) => {
	const cleanHtml = DOMPurify.sanitize(html, {
		USE_PROFILES: { html: true },
		FORBID_ATTR: ['style'],
	});

	return (
		<div dangerouslySetInnerHTML={{__html: cleanHtml}}></div>
	)
}