.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1765 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1765 demo
grafico:
	./bin/ara1765 grafico > assets/grafico.svg
serve:
	./bin/ara1765 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1765 grafico > /tmp/ara1765-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1765-grafico-check.svg
	./bin/ara1765 demo > /dev/null
	./bin/ara1765 analyze exemplo/session.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
