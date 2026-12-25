import java.io.*;
import java.util.*;

public class Main {
    // mats[i] = {x1, y1, x2, y2}. Return {thickness, area}.
    static long[] thickest(int[][] mats) {
        int n = mats.length;
        int[] allX = new int[2 * n], allY = new int[2 * n];
        for (int k = 0; k < n; k++) {
            allX[2 * k] = mats[k][0];
            allX[2 * k + 1] = mats[k][2];
            allY[2 * k] = mats[k][1];
            allY[2 * k + 1] = mats[k][3];
        }
        int[] xs = Arrays.stream(allX).sorted().distinct().toArray();
        int[] ys = Arrays.stream(allY).sorted().distinct().toArray();
        int w = xs.length, h = ys.length;
        int[][] diff = new int[h][w];
        for (int[] m : mats) {
            int a = Arrays.binarySearch(xs, m[0]), b = Arrays.binarySearch(xs, m[2]);
            int c = Arrays.binarySearch(ys, m[1]), d = Arrays.binarySearch(ys, m[3]);
            diff[c][a]++;
            diff[c][b]--;
            diff[d][a]--;
            diff[d][b]++;  // viz: mark
        }
        int[] row = new int[w];
        int best = 0;
        long area = 0;
        for (int j = 0; j + 1 < h; j++) {
            int run = 0;
            for (int i = 0; i < w; i++) row[i] += run += diff[j][i];  // viz: row
            for (int i = 0; i + 1 < w; i++) {
                if (row[i] < best) continue;
                long size = (long) (xs[i + 1] - xs[i]) * (ys[j + 1] - ys[j]);
                if (row[i] > best) {
                    best = row[i];
                    area = size;
                } else {
                    area += size;
                }
            }
        }
        return new long[] {best, area};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] mats = new int[n][4];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < 4; j++) mats[i][j] = in.nextInt();
        }
        long[] answer = thickest(mats);
        System.out.println(answer[0] + " " + answer[1]);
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
