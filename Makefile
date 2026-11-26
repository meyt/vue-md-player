NVM_DIR := $(HOME)/.nvm
NODE := 22
NVM := . $(NVM_DIR)/nvm.sh && nvm use $(NODE)

.PHONY: install
install:
	$(NVM) && npm install

.PHONY: dev
dev:
	$(NVM) && npm run dev

.PHONY: build
build:
	$(NVM) && npm run build

.PHONY: build-storybook
build-storybook:
	$(NVM) && npm run build-storybook
