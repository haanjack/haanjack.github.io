"""Resolve Material's language links against the chapter being rendered."""


def on_page_context(context, page, config, **kwargs):
    config.extra['alternate'] = [
        dict(name=name, lang=lang, link=prefix + 'aidc-studio/manual/' + page.url)
        for lang, name, prefix in [('ko', '한국어', '/'), ('en', 'English', '/en/')]
    ]
