import java.io.*;
import java.util.*;

public class Main {
    static double gatherTime(int n, double L, double[] pos, double[] speed) {
        double t = 0;
        while (true) {
            double front = -1e18, back = 1e18, lead = 0, tail = 0;
            for (int i = 0; i < n; i++) {
                double x = pos[i] + speed[i] * t;
                if (x > front) {
                    front = x;
                    lead = speed[i];
                }
                if (x < back) {
                    back = x;
                    tail = speed[i];
                }
            }
            double width = front - back;  // viz: look
            if (width <= L + 1e-6) return t;
            double slope = lead - tail;
            if (slope >= 0) return -1.0;
            t += (width - L) / -slope;  // viz: jump
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        double L = in.nextInt();
        double[] pos = new double[n], speed = new double[n];
        for (int i = 0; i < n; i++) {
            pos[i] = in.nextInt();
            speed[i] = in.nextInt();
        }
        double t = gatherTime(n, L, pos, speed);
        System.out.println(t < 0 ? "-1" : String.format("%.9f", t));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
