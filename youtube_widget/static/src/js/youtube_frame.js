/** @odoo-module */

import { registry } from "@web/core/registry";
import { standardFieldProps } from "@web/views/fields/standard_field_props";
import { Component, useState } from "@odoo/owl";

export class YoutubeFrame extends Component {
    static template = "fly_learning.YoutubeFrame";
    static props = {
        ...standardFieldProps,
    };

    setup() {
        this.state = useState({ editing: false });
    }

    get embedUrl() {
        const url = this.props.record.data[this.props.name];
        if (!url) return null;

        let videoId = null;
        // Standard YouTube URL regex
        const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
        const match = url.match(youtubeRegex);

        if (match && match[1]) {
            videoId = match[1];
        }

        return videoId ? `https://www.youtube.com/embed/${videoId}` : null;
    }

    onUpdate(ev) {
        this.props.record.update({ [this.props.name]: ev.target.value });
    }
}

export const youtubeFrame = {
    component: YoutubeFrame,
    displayName: "YouTube Frame",
};

registry.category("fields").add("youtube_frame", youtubeFrame);
