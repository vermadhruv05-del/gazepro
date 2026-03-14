#!/bin/bash

echo "Starting deployment"

cd $DEPLOYMENT_TARGET

git pull origin main

echo "Installing dependencies"
npm install

echo "Building project"
npm run build

echo "Deploying build files"

rm -rf public_html/*
cp -r dist/* public_html/

echo "Deployment finished"